// 浏览器和静态构建共用路由表；产品独立域名不再带内部项目名。
//
// 法务页译本（2026-12-20）：同一份文件的各语言版共用 legalGroup（privacy / terms），languageLabel 是语言切换链接文字。
// draft: true 表示机翻稿待法务审校、未生效：createRouteMetadata() 默认剔除它们，生产构建不产出路径、
// 不进 sitemap / hreflang，也不出现在语言切换里；只有 dev 服务器（includeDrafts）可预览。
// 审校通过后：删页面里的 LegalDraftNotice、把 draft 改为 false，再按 README 的部署步骤发布。
export function createRouteMetadata({ includeDrafts = false } = {}) {
  const routes = {
    home: {
      path: '/', lang: 'en',
      title: 'Mapvoy — You\'ve been further than you think.',
      description: 'Every place in your photos, on a 3D globe. Mapvoy builds a travel map from the photos already on your iPhone, with your trips found and your countries counted.',
    },
    privacy: {
      path: '/privacy', lang: 'en', legalGroup: 'privacy', languageLabel: 'English',
      title: 'Privacy Policy — Mapvoy',
      description: 'How Mapvoy processes your photo library locally, uses Apple and other service providers, and lets you control diagnostics and optional analytics.',
    },
    privacyFr: {
      path: '/privacy/fr', lang: 'fr-CA', legalGroup: 'privacy', languageLabel: 'Français (Canada)',
      title: 'Politique de confidentialité — Mapvoy',
      description: 'Traitement local des photos, services Apple et autres fournisseurs, diagnostics et analyses facultatives : vos renseignements et vos choix dans Mapvoy.',
    },
    terms: {
      path: '/terms', lang: 'en', legalGroup: 'terms', languageLabel: 'English',
      title: 'Terms of Use — Mapvoy',
      description: 'Mapvoy Terms of Use. Subscription terms, your content, and how Mapvoy Pro works.',
    },
    termsFr: {
      path: '/terms/fr', lang: 'fr-CA', legalGroup: 'terms', languageLabel: 'Français (Canada)',
      title: 'Conditions d’utilisation — Mapvoy',
      description: 'Conditions d’utilisation de Mapvoy : abonnements, contenu personnel, Mapvoy Pro et droits des consommateurs.',
    },
    infoDe: {
      path: '/info/de', lang: 'de', languageGroup: 'essentialInfo',
      title: 'Verbraucher-, Datenschutz- und Nutzungshinweise — Mapvoy',
      description: 'Deutschsprachige Informationen zu Mapvoy, Bedienung, Abonnements, Widerruf und Datenschutz. Die App-Oberfläche bleibt Englisch und Französisch.',
    },
    infoNl: {
      path: '/info/nl', lang: 'nl', languageGroup: 'essentialInfo',
      title: 'Informatie over gebruik, aankopen en privacy — Mapvoy',
      description: 'Nederlandstalige informatie over gebruik, abonnementen, herroeping en privacy bij Mapvoy. De app-interface is Engels en Frans.',
    },
    infoEt: {
      path: '/info/et', lang: 'et', languageGroup: 'essentialInfo',
      title: 'Teave kasutamise, ostude ja isikuandmete kohta — Mapvoy',
      description: 'Eestikeelne teave Mapvoy kasutamise, tellimuste, taganemise ja andmekaitse kohta. Rakenduse kasutajaliides on inglise ja prantsuse keeles.',
    },
    infoIt: {
      path: '/info/it', lang: 'it', languageGroup: 'essentialInfo',
      title: 'Informazioni su utilizzo, acquisti e privacy — Mapvoy',
      description: 'Informazioni in italiano su funzioni, utilizzo, abbonamenti, recesso e privacy. L’interfaccia di Mapvoy resta in inglese e francese.',
    },
    infoCs: {
      path: '/info/cs', lang: 'cs', languageGroup: 'essentialInfo',
      title: 'Informace o používání, nákupech a soukromí — Mapvoy',
      description: 'České informace o funkcích, používání, předplatném, odstoupení a soukromí. Rozhraní Mapvoy zůstává v angličtině a francouzštině.',
    },
    infoPt: {
      path: '/info/pt', lang: 'pt-PT', languageGroup: 'essentialInfo',
      title: 'Informações de utilização, compras e privacidade — Mapvoy',
      description: 'Informações em português sobre funções, utilização, assinaturas, livre resolução e privacidade. A interface mantém-se em inglês e francês.',
    },
    support: {
      path: '/support', lang: 'en',
      title: 'Support — Mapvoy',
      description: 'Help, FAQs, and contact for Mapvoy — the photo travel mapping app.',
    },
    infoHu: {
      path: '/info/hu', lang: 'hu', languageGroup: 'essentialInfo',
      title: 'Használat, vásárlások és adatvédelem — Mapvoy',
      description: 'Magyar tájékoztató a Mapvoy funkcióiról, használatáról, előfizetéseiről, elállásról és adatvédelemről. A kezelőfelület angol és francia.',
    },
    infoPl: {
      path: '/info/pl', lang: "pl", languageGroup: 'essentialInfo',
      title: "Informacje o użytkowaniu, zakupach i prywatności — Mapvoy",
      description: "Informacje po polsku o funkcjach, zakupach, subskrypcjach, reklamacjach i prywatności Mapvoy. Interfejs pozostaje angielski i francuski.",
    },
    infoHr: {
      path: '/info/hr', lang: "hr", languageGroup: 'essentialInfo',
      title: "Informacije o uporabi, kupnji i privatnosti — Mapvoy",
      description: "Bitne informacije na hrvatskom o uporabi, kupnji, pretplatama, prigovorima i privatnosti. Sučelje je englesko i francusko.",
    },
    infoLt: {
      path: '/info/lt', lang: "lt", languageGroup: 'essentialInfo',
      title: "Informacija apie naudojimą, pirkimą ir privatumą — Mapvoy",
      description: "Esminė informacija lietuviškai apie naudojimą, pirkimą, prenumeratas, skundus ir privatumą. Sąsaja anglų ir prancūzų kalbomis.",
    },
    infoCy: {
      path: '/info/cy', lang: 'el-CY', languageGroup: 'essentialInfo',
      title: 'Πληροφορίες χρήσης, αγορών και απορρήτου — Κύπρος — Mapvoy',
      description: 'Πληροφορίες στα ελληνικά για χρήση, αγορές και δεδομένα στην Κύπρο. Περιβάλλον εφαρμογής αγγλικά και γαλλικά.',
    },
    infoKo: {
      path: '/info/ko', lang: 'ko', languageGroup: 'essentialInfo',
      title: 'Mapvoy 이용·구매 및 개인정보 처리 안내',
      description: 'Mapvoy 이용 조건, 자동 갱신, 환불과 개인정보 처리에 관한 한국어 안내. 앱 화면은 영어와 프랑스어입니다.',
    },
    information: {
      path: '/info', lang: 'en',
      title: 'Product information · Informations produit — Mapvoy',
      description: 'Choose a language for essential Mapvoy use, purchase and privacy information. App interface: English and French.',
    },
    infoBg: {
      path: '/info/bg', lang: "bg", languageGroup: 'essentialInfo',
      title: "Информация за използване, покупки и поверителност — Mapvoy",
      description: "Основна информация за използване, покупки, абонаменти и поверителност. Интерфейсът остава английски и френски.",
    },
    infoEl: {
      path: '/info/el', lang: "el", languageGroup: 'essentialInfo',
      title: "Πληροφορίες χρήσης, αγορών και απορρήτου — Mapvoy",
      description: "Βασικές πληροφορίες για χρήση, αγορές, συνδρομές και απόρρητο. Το περιβάλλον παραμένει αγγλικό και γαλλικό.",
    },
    infoRo: {
      path: '/info/ro', lang: "ro", languageGroup: 'essentialInfo',
      title: "Informații despre utilizare, cumpărături și confidențialitate — Mapvoy",
      description: "Informații esențiale despre utilizare, cumpărături, abonamente și confidențialitate. Interfața rămâne engleză și franceză.",
    },
    infoIs: {
      path: '/info/is', lang: 'is', languageGroup: 'essentialInfo',
      title: 'Upplýsingar um notkun, kaup og persónuvernd — Mapvoy',
      description: 'Nauðsynlegar upplýsingar á íslensku um notkun, kaup, áskriftir og persónuvernd. Viðmót appsins er á ensku og frönsku.',
    },
    infoLv: {
      path: '/info/lv', lang: 'lv', languageGroup: 'essentialInfo',
      title: 'Informācija par lietošanu, pirkumiem un privātumu — Mapvoy',
      description: 'Būtiskā informācija latviski par Mapvoy lietošanu, pirkumiem, abonementiem un privātumu. Saskarne ir angļu un franču valodā.',
    },
    infoSl: {
      path: '/info/sl', lang: 'sl', languageGroup: 'essentialInfo',
      title: 'Pomembne informacije o uporabi, nakupih in zasebnosti — Mapvoy',
      description: 'Potrebne informacije v slovenščini o Mapvoy, nakupih, naročninah, odstopu in zasebnosti. Vmesnik je angleški in francoski.',
    },
    infoJa: {
      path: '/info/ja', lang: 'ja', languageGroup: 'essentialInfo',
      title: '利用・購入・個人情報に関する重要事項 — Mapvoy',
      description: 'Mapvoyの日本語による必要な利用・取引・個人情報の説明。画面と通常のサポートは英語・フランス語です。',
    },
    infoSk: {
      path: '/info/sk', lang: 'sk', languageGroup: 'essentialInfo',
      title: 'Používanie, nákupy a ochrana údajov — Mapvoy',
      description: 'Slovenské informácie o funkciách, používaní, predplatnom, odstúpení a osobných údajoch. Rozhranie Mapvoy je v angličtine a francúzštine.',
    },
  }
  for (const translation of LEGAL_TRANSLATIONS) {
    for (const group of ['privacy', 'terms']) {
      const text = translation[group]
      routes[group + translation.suffix] = {
        path: `/${group}/${translation.slug}`, lang: translation.lang, legalGroup: group,
        languageLabel: translation.languageLabel, draft: translation.draft,
        title: text.title, description: text.description,
      }
    }
  }
  return Object.fromEntries(Object.entries(routes).filter(([, meta]) => includeDrafts || !meta.draft))
}

// 隐私政策 / 使用条款的机翻译本。页面组件见 pages/Privacy<suffix>.jsx、pages/Terms<suffix>.jsx，
// 与 ChartedApp.jsx 的 LEGAL_PAGES 一一对应。slug 是 URL 段（与 App 的 LanguagePacks/<lang>/legal.json 一致）。
//
// 草稿译本整组放在 import.meta.env.DEV 三元式里：生产构建里 Vite 把它替换成 false，Rollup 连同数组字面量一起删掉，
// 正式产物不含任何草稿标题／描述（只靠 draft 过滤会剔除路由，但文本仍会被打进主包）。Node 侧（vite.config.js
// 生成静态页与 sitemap）没有 import.meta.env，同样得到空数组。
// 发布某种语言：删掉其页面的 LegalDraftNotice，把条目从 DRAFT_LEGAL_TRANSLATIONS 移到 PUBLISHED_LEGAL_TRANSLATIONS、
// draft 改为 false，并同步把 ChartedApp.jsx 的页面和 optionalTransferInformation.js 的段落移出 DEV 分支。
const PUBLISHED_LEGAL_TRANSLATIONS = []

const DRAFT_LEGAL_TRANSLATIONS = import.meta.env?.DEV ? [
  {
    suffix: 'De', slug: 'de', lang: 'de', languageLabel: 'Deutsch', draft: true,
    privacy: { title: 'Datenschutzerklärung — Mapvoy', description: 'Wie Mapvoy Ihre Fotomediathek lokal verarbeitet, Apple und andere Dienstleister nutzt und Ihnen Kontrolle über Diagnosedaten und optionale Analysen gibt.' },
    terms: { title: 'Nutzungsbedingungen — Mapvoy', description: 'Nutzungsbedingungen von Mapvoy: Abonnements, Ihre Inhalte, Mapvoy Pro und Verbraucherrechte.' },
  },
  {
    suffix: 'Ja', slug: 'ja', lang: 'ja', languageLabel: '日本語', draft: true,
    privacy: { title: 'プライバシーポリシー — Mapvoy', description: 'Mapvoyによる写真ライブラリの端末内処理、Appleなどのサービス提供者の利用、診断データと任意の分析に関する選択について。' },
    terms: { title: '利用規約 — Mapvoy', description: 'Mapvoyの利用規約：サブスクリプション、お客様のコンテンツ、Mapvoy Pro、消費者の権利。' },
  },
  {
    suffix: 'Ko', slug: 'ko', lang: 'ko', languageLabel: '한국어', draft: true,
    privacy: { title: '개인정보 처리방침 — Mapvoy', description: 'Mapvoy의 사진 보관함 기기 내 처리, Apple 및 기타 서비스 제공자 이용, 진단 정보와 선택적 분석에 대한 이용자의 선택.' },
    terms: { title: '이용약관 — Mapvoy', description: 'Mapvoy 이용약관: 구독, 이용자의 콘텐츠, Mapvoy Pro 및 소비자 권리.' },
  },
  {
    suffix: 'It', slug: 'it', lang: 'it', languageLabel: 'Italiano', draft: true,
    privacy: { title: 'Informativa sulla privacy — Mapvoy', description: 'Come Mapvoy elabora localmente la tua libreria foto, quali fornitori utilizza e come puoi controllare diagnostica e analisi facoltative.' },
    terms: { title: 'Condizioni d’uso — Mapvoy', description: 'Condizioni d’uso di Mapvoy: abbonamenti, i tuoi contenuti, Mapvoy Pro e diritti dei consumatori.' },
  },
  {
    suffix: 'Es', slug: 'es', lang: 'es', languageLabel: 'Español', draft: true,
    privacy: { title: 'Política de privacidad — Mapvoy', description: 'Cómo Mapvoy procesa su fototeca en el dispositivo, qué proveedores utiliza y cómo puede controlar los diagnósticos y la analítica opcional.' },
    terms: { title: 'Condiciones de uso — Mapvoy', description: 'Condiciones de uso de Mapvoy: suscripciones, su contenido, Mapvoy Pro y derechos de los consumidores.' },
  },
  {
    suffix: 'PtBr', slug: 'pt-br', lang: 'pt-BR', languageLabel: 'Português (Brasil)', draft: true,
    privacy: { title: 'Política de Privacidade — Mapvoy', description: 'Como o Mapvoy trata sua fototeca no dispositivo, quais fornecedores utiliza e como você controla diagnósticos e análises opcionais.' },
    terms: { title: 'Termos de Uso — Mapvoy', description: 'Termos de Uso do Mapvoy: assinaturas, seu conteúdo, Mapvoy Pro e direitos do consumidor.' },
  },
  {
    suffix: 'Sv', slug: 'sv', lang: 'sv', languageLabel: 'Svenska', draft: true,
    privacy: { title: 'Integritetspolicy — Mapvoy', description: 'Hur Mapvoy behandlar ditt fotobibliotek lokalt, vilka leverantörer som används och hur du styr diagnostik och valfri analys.' },
    terms: { title: 'Användarvillkor — Mapvoy', description: 'Användarvillkor för Mapvoy: prenumerationer, ditt innehåll, Mapvoy Pro och konsumenträttigheter.' },
  },
  {
    suffix: 'Nl', slug: 'nl', lang: 'nl', languageLabel: 'Nederlands', draft: true,
    privacy: { title: 'Privacybeleid — Mapvoy', description: 'Hoe Mapvoy uw fotobibliotheek lokaal verwerkt, welke dienstverleners worden gebruikt en hoe u diagnostiek en optionele analyses beheert.' },
    terms: { title: 'Gebruiksvoorwaarden — Mapvoy', description: 'Gebruiksvoorwaarden van Mapvoy: abonnementen, uw inhoud, Mapvoy Pro en consumentenrechten.' },
  },
  {
    suffix: 'Da', slug: 'da', lang: 'da', languageLabel: 'Dansk', draft: true,
    privacy: { title: 'Privatlivspolitik — Mapvoy', description: 'Sådan behandler Mapvoy dit fotobibliotek lokalt, hvilke leverandører der bruges, og hvordan du styrer diagnosticering og valgfri analyse.' },
    terms: { title: 'Brugsvilkår — Mapvoy', description: 'Brugsvilkår for Mapvoy: abonnementer, dit indhold, Mapvoy Pro og forbrugerrettigheder.' },
  },
] : []

export const LEGAL_TRANSLATIONS = [...PUBLISHED_LEGAL_TRANSLATIONS, ...DRAFT_LEGAL_TRANSLATIONS]

export const CHARTED_ROUTE_META = createRouteMetadata({ includeDrafts: Boolean(import.meta.env?.DEV) })

export function routeLanguageAlternates(meta, routes = CHARTED_ROUTE_META) {
  // 必要告知互为译本；不将精简告知伪标为完整 Privacy/Terms 的语言替代。
  if (meta.languageGroup) return Object.values(routes).filter((route) => route.languageGroup === meta.languageGroup)
  // 完整 Privacy / Terms 只与同一 legalGroup 的已发布译本互为替代（草稿已在 createRouteMetadata 里剔除）。
  if (meta.legalGroup) {
    const group = Object.values(routes).filter((route) => route.legalGroup === meta.legalGroup)
    return group.length > 1 ? group : []
  }
  return []
}
