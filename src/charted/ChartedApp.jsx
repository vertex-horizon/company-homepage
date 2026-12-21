import { lazy, Suspense, useEffect, useRef, useState, useCallback } from 'react'
import './ChartedApp.css'

import Home from './pages/Home.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import PrivacyFr from './pages/PrivacyFr.jsx'
import TermsFr from './pages/TermsFr.jsx'
import Support from './pages/Support.jsx'
import RegionalInfo, { RegionalIndex } from './pages/RegionalInfo.jsx'
import { Stars, CursorGlow } from './effects.jsx'
import { APP_STORE_URL, SUPPORT_EMAIL, PARENT_SITE, PRODUCT_ORIGIN, productPath } from './config.js'
import { CHARTED_ROUTE_META, routeLanguageAlternates } from './routeMetadata.js'

/** Mapvoy product site. Public routes are rooted at mapvoy.app. */

// 法务页译本：路由键 → 页面组件（路由元数据见 routeMetadata.js 的 LEGAL_TRANSLATIONS）。
// 英法两页随主包加载；其他语言按需加载，每种语言一个独立 chunk，不拖大主包。
// 草稿译本放在 import.meta.env.DEV 分支里：生产构建删掉这些动态 import，不产出草稿 chunk，
// 正式站点的静态资源里也就没有草稿文本。发布某种语言时把它的两行移出 DEV 分支（见 routeMetadata.js）。
const LEGAL_PAGES = {
  privacy: Privacy, terms: Terms, privacyFr: PrivacyFr, termsFr: TermsFr,
  ...(import.meta.env.DEV ? {
  privacyDe: lazy(() => import('./pages/PrivacyDe.jsx')), termsDe: lazy(() => import('./pages/TermsDe.jsx')),
  privacyJa: lazy(() => import('./pages/PrivacyJa.jsx')), termsJa: lazy(() => import('./pages/TermsJa.jsx')),
  privacyKo: lazy(() => import('./pages/PrivacyKo.jsx')), termsKo: lazy(() => import('./pages/TermsKo.jsx')),
  privacyIt: lazy(() => import('./pages/PrivacyIt.jsx')), termsIt: lazy(() => import('./pages/TermsIt.jsx')),
  privacyEs: lazy(() => import('./pages/PrivacyEs.jsx')), termsEs: lazy(() => import('./pages/TermsEs.jsx')),
  privacyPtBr: lazy(() => import('./pages/PrivacyPtBr.jsx')), termsPtBr: lazy(() => import('./pages/TermsPtBr.jsx')),
  privacySv: lazy(() => import('./pages/PrivacySv.jsx')), termsSv: lazy(() => import('./pages/TermsSv.jsx')),
  privacyNl: lazy(() => import('./pages/PrivacyNl.jsx')), termsNl: lazy(() => import('./pages/TermsNl.jsx')),
  privacyDa: lazy(() => import('./pages/PrivacyDa.jsx')), termsDa: lazy(() => import('./pages/TermsDa.jsx')),
  } : {}),
}

function getRoute() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/' // strip trailing slash
  return Object.keys(CHARTED_ROUTE_META).find(
    (key) => CHARTED_ROUTE_META[key].path === path,
  ) ?? 'home' // unknown sub-route → home
}

export default function ChartedApp() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const handlePop = () => setRoute(getRoute())
    window.addEventListener('popstate', handlePop)
    return () => window.removeEventListener('popstate', handlePop)
  }, [])

  // Scroll to top on route change (better than browsers' restore for SPA-as-MPA UX)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route])

  const navigate = useCallback((to) => {
    if (window.location.pathname === to) return
    window.history.pushState({}, '', to)
    setRoute(getRoute())
  }, [])

  // Update <title> + meta tags per page (SEO + social share previews)
  useEffect(() => {
    const meta = CHARTED_ROUTE_META[route]
    if (!meta) return
    document.title = meta.title
    document.documentElement.lang = meta.lang

    // Set or create a meta tag, by either name= or property=
    const setMeta = (key, attr, value) => {
      let tag = document.querySelector(`meta[${attr}="${key}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute(attr, key)
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', value)
    }

    setMeta('description', 'name', meta.description)
    setMeta('og:title', 'property', meta.title)
    setMeta('og:site_name', 'property', 'Mapvoy')
    setMeta('og:description', 'property', meta.description)
    setMeta('twitter:title', 'name', meta.title)
    setMeta('twitter:description', 'name', meta.description)
    setMeta('og:url', 'property', `${PRODUCT_ORIGIN}${meta.path}`)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `${PRODUCT_ORIGIN}${meta.path}`
    // SPA 切换必须清理上一页语言链接，避免隐私页导航后仍指向条款的法语替代页。
    document.querySelectorAll('link[data-charted-language]').forEach((tag) => tag.remove())
    routeLanguageAlternates(meta).forEach((alternate) => {
      const tag = document.createElement('link')
      tag.rel = 'alternate'
      tag.hreflang = alternate.lang
      tag.href = `${PRODUCT_ORIGIN}${alternate.path}`
      tag.setAttribute('data-charted-language', '')
      document.head.appendChild(tag)
    })
  }, [route])

  // Global ambient effects — only on Home (legal pages stay distraction-free)
  const isHome = route === 'home'

  return (
    <div className="charted-app">
      {isHome && <Stars />}
      {isHome && <CursorGlow />}
      <Nav navigate={navigate} />
      <main className="charted-main">
        {route === 'home' && <Home navigate={navigate} />}
        {LEGAL_PAGES[route] && <LegalPage component={LEGAL_PAGES[route]} navigate={navigate} />}
        {route === 'support' && <Support navigate={navigate} />}
        {route === 'information' && <RegionalIndex navigate={navigate} />}
        {CHARTED_ROUTE_META[route]?.languageGroup === 'essentialInfo' && <RegionalInfo language={CHARTED_ROUTE_META[route].lang} navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
    </div>
  )
}

function LegalPage({ component: Page, navigate }) {
  return (
    <Suspense fallback={null}>
      <Page navigate={navigate} />
    </Suspense>
  )
}

/* ────────────────────────────────────────────────────────────
 * Shared link helper (intercepts in-app navigation)
 * ──────────────────────────────────────────────────────────── */
export function NavLink({ to, navigate, children, className, ...rest }) {
  const handleClick = (e) => {
    // honor cmd/ctrl+click and middle-click for new tab
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
    e.preventDefault()
    navigate(to)
  }
  return (
    <a href={to} className={className} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}

/* ────────────────────────────────────────────────────────────
 * Mapvoy brand mark
 *
 * Source of truth: life-footprints/Charted/AppIcon.icon (approved stamp globe)
 * Pre-resized to 180px in /public/mapvoy/icon/icon-180.png so browsers
 * don't down-scale a 1024px PNG every render.
 *
 * The wrapping rounded square + ring matches Apple's icon presentation
 * shape (squircle) so the mark reads as a real app icon at small sizes.
 * ──────────────────────────────────────────────────────────── */
function ChartedMark({ size = 28 }) {
  return (
    <span
      className="c-mark"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img src="/mapvoy/icon/icon-180.png" alt="" width={size} height={size} />
    </span>
  )
}

/* ────────────────────────────────────────────────────────────
 * Nav (sticky + blur)
 * ──────────────────────────────────────────────────────────── */
function Nav({ navigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Wrap navigate so mobile menu auto-closes on link click.
  // Avoids the React 19 anti-pattern of synchronous setState in an effect
  // listening to the route prop.
  const navigateAndClose = useCallback(
    (to) => {
      setOpen(false)
      navigate(to)
    },
    [navigate],
  )

  return (
    <nav className={`c-nav${scrolled ? ' is-scrolled' : ''}`} ref={navRef} lang="en">
      <div className="c-nav-inner">
        <NavLink to={productPath('')} navigate={navigateAndClose} className="c-nav-brand">
          <ChartedMark />
          <span>Mapvoy</span>
        </NavLink>

        <div className={`c-nav-links${open ? ' is-open' : ''}`}>
          <NavLink to={productPath('')} navigate={navigateAndClose}>Overview</NavLink>
          <NavLink to={productPath('/support')} navigate={navigateAndClose}>Support</NavLink>
          <NavLink to={productPath('/privacy')} navigate={navigateAndClose}>Privacy</NavLink>
          <a href={PARENT_SITE} className="c-nav-link-vh" title="Vertex Horizon">
            By Vertex Horizon →
          </a>
        </div>

        <a
          className="c-nav-cta"
          href={APP_STORE_URL}
          target="_blank"
          rel="noreferrer"
        >
          Download
        </a>

        <button
          type="button"
          className="c-nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}

/* ────────────────────────────────────────────────────────────
 * Footer (App Store-required link surfaces visible on every page)
 * ──────────────────────────────────────────────────────────── */
function Footer({ navigate }) {
  return (
    <footer className="c-footer" lang="en">
      <div className="c-footer-inner">
        <div className="c-footer-brand">
          <ChartedMark size={24} />
          <span>Mapvoy</span>
        </div>

        <div className="c-footer-cols">
          <div className="c-footer-col">
            <h4>Mapvoy</h4>
            <NavLink to={productPath('')} navigate={navigate}>Overview</NavLink>
            <a href={APP_STORE_URL} target="_blank" rel="noreferrer">
              App Store
            </a>
            <NavLink to={productPath('/support')} navigate={navigate}>Support</NavLink>
          </div>

          <div className="c-footer-col">
            <h4>Legal</h4>
            <NavLink to={productPath('/info/de')} navigate={navigate} lang="de">Deutsch</NavLink>
            <NavLink to={productPath('/info/nl')} navigate={navigate} lang="nl">Nederlands</NavLink>
            <NavLink to={productPath('/info/et')} navigate={navigate} lang="et">Eesti</NavLink>
            <NavLink to={productPath('/info/it')} navigate={navigate} lang="it">Italiano</NavLink>
            <NavLink to={productPath('/info/cs')} navigate={navigate} lang="cs">Čeština</NavLink>
            <NavLink to={productPath('/info/pt')} navigate={navigate} lang="pt-PT">Português</NavLink>
            <NavLink to={productPath('/info/hu')} navigate={navigate} lang="hu">Magyar</NavLink>
            <NavLink to={productPath('/info/sk')} navigate={navigate} lang="sk">Slovenčina</NavLink>
            <NavLink to={productPath('/info/pl')} navigate={navigate} lang="pl">Polski</NavLink>
            <NavLink to={productPath('/info/hr')} navigate={navigate} lang="hr">Hrvatski</NavLink>
            <NavLink to={productPath('/info/lt')} navigate={navigate} lang="lt">Lietuvių</NavLink>
            <NavLink to={productPath('/info/bg')} navigate={navigate} lang="bg">Български</NavLink>
            <NavLink to={productPath('/info/el')} navigate={navigate} lang="el">Ελληνικά</NavLink>
            <NavLink to={productPath('/info/ro')} navigate={navigate} lang="ro">Română</NavLink>
            <NavLink to={productPath('/info/cy')} navigate={navigate} lang="el-CY">Ελληνικά (Κύπρος)</NavLink>
            <NavLink to={productPath('/info/is')} navigate={navigate} lang="is">Íslenska</NavLink>
            <NavLink to={productPath('/info/lv')} navigate={navigate} lang="lv">Latviešu</NavLink>
            <NavLink to={productPath('/info/ja')} navigate={navigate} lang="ja">日本語</NavLink>
            <NavLink to={productPath('/info/sl')} navigate={navigate} lang="sl">Slovenščina</NavLink>
            <NavLink to={productPath('/info/ko')} navigate={navigate} lang="ko">한국어</NavLink>
            <NavLink to={productPath('/privacy')} navigate={navigate}>Privacy Policy</NavLink>
            <NavLink to={productPath('/terms')} navigate={navigate}>Terms of Use</NavLink>
          </div>

          <div className="c-footer-col">
            <h4>Company</h4>
            <a href={PARENT_SITE}>Vertex Horizon</a>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </div>
        </div>

        <div className="c-footer-bottom">
          <p className="c-footer-copy">
            © {new Date().getFullYear()} Vertex Horizon Inc. — Made with care, on device.
          </p>
          <p className="c-footer-tagline">Mapvoy: map + voyage.</p>
        </div>

        <p className="c-footer-attribution">
          Earth imagery courtesy of NASA Visible Earth (Public Domain).
          Country boundaries from Natural Earth (Public Domain).
          Earth textures by Solar System Scope (CC BY 4.0).{' '}
          <a href="/mapvoy/credits.html">Artwork credits</a>.
        </p>
      </div>
    </footer>
  )
}

/* ────────────────────────────────────────────────────────────
 * Re-export shared config (canonical source: ./config.js).
 * Older files still import these from ChartedApp.jsx for back-compat.
 * ──────────────────────────────────────────────────────────── */
export { APP_STORE_URL, SUPPORT_EMAIL, PARENT_SITE }
