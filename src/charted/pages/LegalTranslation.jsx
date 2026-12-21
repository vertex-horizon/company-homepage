import { NavLink } from '../ChartedApp.jsx'
import { productPath } from '../config.js'
import { CHARTED_ROUTE_META } from '../routeMetadata.js'

/**
 * 法务页译本的共用部件（2026-12-20，隐私政策 / 条款多语言机翻稿）。
 *
 * 决策：
 *   · 英文 Privacy.jsx / Terms.jsx 是事实与义务的权威来源；各语言页是它的译本。
 *   · 译本在法务审校前是草稿：路由元数据标 `draft: true`，生产构建不产出该路径、不进 sitemap / hreflang，
 *     只有 `npm run dev` 能预览（见 routeMetadata.js）。页面顶部的 LegalDraftNotice 是第二道保险：
 *     即使误发布，读者也会看到「未生效、以英文版为准」。审校通过后删掉横幅、把 draft 改为 false 才算发布。
 *   · 语言切换链接从路由表按 legalGroup 生成，只列出已发布（或本地预览中）的译本，
 *     发布一种语言不需要再改每个页面。
 */

export function LegalDraftNotice({ englishPath, children }) {
  return (
    <div className="c-doc-summary" role="note" data-legal-draft="">
      <p><strong>{children}</strong></p>
      <p lang="en">
        Machine-translated draft pending legal review — not in effect. The{' '}
        <a href={productPath(englishPath)}>English version</a> is the version currently in effect.
      </p>
    </div>
  )
}

export function LegalLanguageLinks({ group, current, navigate }) {
  const routes = Object.entries(CHARTED_ROUTE_META)
    .filter(([key, meta]) => meta.legalGroup === group && key !== current && meta.languageLabel)
  if (routes.length === 0) return null
  return (
    <p className="c-legal-languages">
      {routes.map(([key, meta], index) => (
        <span key={key}>
          {index > 0 && ' · '}
          <NavLink to={productPath(meta.path)} navigate={navigate} hrefLang={meta.lang} lang={meta.lang}>{meta.languageLabel}</NavLink>
        </span>
      ))}
    </p>
  )
}
