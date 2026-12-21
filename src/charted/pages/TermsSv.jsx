import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：瑞典语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）。
 *
 * 发布条件：当地懂法律的审校者审校通过、删除本页的 LegalDraftNotice、routeMetadata 里本页 draft 改为 false
 * 之后才算发布；在此之前本页只在 dev 预览可见。英文 Terms.jsx 是事实与义务的权威来源，
 * 本页逐句翻译，不增删法律实质、不按瑞典本地化法律内容（德奥撤回权、法国保证说明等段落照译保留）。
 *
 * 用语：称呼用 du；消费者撤回权用 ångerrätt；订阅用 prenumeration；App 菜单名与 App 瑞典语界面一致
 * （见 life-footprints Scripts/Localization/translations/sv/GLOSSARY.md）。
 * 正文里的 {/* 审校：… *\/} 注释是法务审校项，审校结束后连同横幅一起删除。
 */
export default function TermsSv({ navigate }) {
  return (
    <article className="c-doc" lang="sv">
      <header>
        <h1>Användarvillkor</h1>
        <div className="c-doc-meta">
          <span><strong>Senast uppdaterad:</strong> 2 november 2026</span>
          <span><strong>Gäller från:</strong> 1 oktober 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/terms">Maskinöversatt utkast som väntar på juridisk granskning och ännu inte gäller. Tills vidare gäller den engelska versionen.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Appens namn:</strong> Mapvoy. Leverantör är Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="terms" current="termsSv" navigate={navigate} />
      {/* 审校：开头段 “Standard EULA” 译为 Apples standardlicensavtal för slutanvändare (Standard EULA)，后文简称 Standard EULA；链接仍指向 Apple 英文版 EULA 页面（按任务规则不改 URL）。“Custom EULA” 译为 anpassat licensavtal (Custom EULA)。“rights or remedies” 中 remedies 统一译为 rättsmedel，见 §4 审校项。 */}
      <p>
        Mapvoy tillhandahålls av <strong>Vertex Horizon Inc.</strong> Dessa villkor beskriver vår app och
        arrangemangen för köp och support. Din licens till appen regleras av Apples{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noreferrer">standardlicensavtal för slutanvändare (Standard EULA)</a>.
        Denna sida är ett kompletterande meddelande, inte en separat programvarulicens eller ett anpassat licensavtal (Custom EULA).
        Inget här tar bort rättigheter eller rättsmedel som tillämplig lag inte tillåter oss att utesluta.
      </p>
      <p>
        <strong>Versionsinformation:</strong> Funktioner och integritetsinställningar kan skilja sig mellan installerade versioner. Se
        informationen för den version av appen du har installerad och integritetspolicyn. Publiceringen av dessa villkor ändrar
        inte hur en äldre installerad version av appen fungerar och ändrar inte retroaktivt ett befintligt köp.
      </p>

      {/* 审校：本段按原文照译“英文与法文版本可免费获得、可在购买前阅读法文版”，没有改成“瑞典语版本也可获得”。瑞典语版发布后此段是否、如何改写（例如是否说明瑞典语版及其效力、与英文版冲突时以何为准），由法务审校决定。 */}
      <p>
        Engelska och franska versioner av detta meddelande och av vår integritetspolicy finns tillgängliga utan
        extra kostnad. Du kan läsa den franska versionen innan du gör ett köp. App Store
        visar belopp, faktureringsperiod, erbjudande och Apples transaktionsvillkor när du köper.
        Att välja engelska innebär inte att du avstår från någon tvingande rätt avseende språk.
      </p>

      <h2>1. Ålderskrav och ansvarsfull användning</h2>
      <p>
        Mapvoy är avsedd för personer som är 13 år eller äldre. Om du är under den ålder som krävs för att ingå
        avtal eller göra köp där du bor, ska du ha tillstånd och hjälp av din förälder eller
        vårdnadshavare. Denna uppgift om ålder är ingen åldersverifiering eller tjänst för föräldrasamtycke.
        Mapvoy är inte utformad som en tjänst för barn. En förälder eller vårdnadshavare kan kontakta
        oss om ett barns uppgifter enligt vad som förklaras i vår integritetspolicy.
      </p>
      <p>
        Använd Mapvoy på ett lagligt sätt och respektera andras rättigheter när du importerar, exporterar eller delar
        innehåll. Användning av och begränsningar för programvarulicensen anges i Standard EULA,
        med förbehåll för tillämplig lag och licenserna för ingående komponenter från tredje part.
      </p>

      <h2>2. Ditt innehåll och appens begränsningar</h2>
      <p>
        Du behåller de rättigheter du har till dina bilder och annat innehåll. Vi förvärvar inte äganderätten
        till ditt lokala innehåll bara för att du använder Mapvoy. Mapvoy läser bilders datum och platser,
        visar bilder och analyserar dem på din enhet för att ordna reseposter. Appen ändrar inte
        dina original i appen Bilder och laddar inte upp ditt bildbibliotek eller din lokala resedatabas till
        våra servrar eller till en AI-tjänst i molnet. Appen Bilder kan hämta iCloud-bilder vid behov.
        Nätverkstjänster används för köp, begärda kartor och adresser, appkonfiguration och
        teknisk delning enligt beskrivningen i vår{' '}
        <NavLink to={productPath('/privacy/sv')} navigate={navigate}>integritetspolicy</NavLink>,
        inklusive de val och begränsningar som gäller för den installerade versionen. Du styr själv exporter och delning
        som du initierar. Förfrågningar om poster som vi faktiskt har eller som leverantörer behandlar för vår räkning
        hanteras enligt integritetspolicyn.
      </p>
      {/* 审校：§2 “entry into a place” 原文有歧义（到过某地 / 合法入境某地）。本稿译为 inresa till en plats，偏“入境”义；若原意是“曾身处某地”，可改为 att du har befunnit dig på en plats。请确认。 */}
      <p>
        Poster, upptäckta platser, uppskattade avstånd fågelvägen, kartgränser och genererad
        text kan vara ofullständiga eller felaktiga. De är inget bevis för en uppmätt rutt, inresa till en
        plats eller en politisk eller rättslig gräns. Granska genererat innehåll innan du delar det.
        Mapvoy är inte avsedd för navigering, nödinsatser, gränspassage eller för att avgöra
        rättslig jurisdiktion.
      </p>
      <p>
        Generativ resetext kräver iOS 26 eller senare och att Apple Intelligence är tillgängligt på din
        enhet, inklusive enhet, språk och region som stöds samt modeller som är redo. När det inte är tillgängligt
        använder Mapvoy lokala mallbaserade sammanfattningar. Att köpa Pro aktiverar inte Apple Intelligence.
      </p>
      <p>
        Funktionen Exportera data skapar utvalda poster i JSON, CSV eller GPX. Den innehåller inte originalbilder
        eller alla ändringar/inställningar och kan inte importeras för att återställa Mapvoy. Där den finns i din installerade version bevarar den separata funktionen
        Säkerhetskopiering och återställning sina angivna personliga poster i en okrypterad JSON-fil och
        kräver ett tomt Mapvoy-bibliotek vid återställning; den återskapar inte originalbilder,
        alla inställningar eller köp. Förvara exporterade filer på en betrodd plats. Att ta bort lokala
        poster eller appen tar inte bort exporter eller säkerhetskopior som har sparats på annat håll, original i appen Bilder,
        köpposter eller rapporter som leverantörer redan har tagit emot.
      </p>

      <h2>3. Köp av Mapvoy Pro</h2>
      {/* 审校：§3 / §4 原文以 “Version 1.1.1” 描述价格显示与管理订阅路径，当前发布线是 App 1.3.0；照译未改。是否应改为不绑定具体版本号的表述，是英文源的问题，需先改英文再重译。 */}
      <p>
        Månads- och årsplanerna är prenumerationer som förnyas automatiskt. Version 1.1.1 visar priser
        som App Store returnerar i din butiks valuta, utan att ersätta dem med ett fast
        pris i amerikanska dollar när prisuppgifter saknas. Apples köpbekräftelse visar
        tillämpligt belopp, faktureringsperiod och erbjudande. Ett årsbelopp delat med tolv är endast en
        jämförelse: årsprenumerationen debiteras årsvis.
      </p>
      <p>
        Aktuella katalogpriser och jämförelser av besparingar kan skilja sig från en befintlig prenumerants
        faktiska förnyelsevillkor. Se Apples prenumerationsinställningar för din nästa debitering. Prisändringar
        följer Apples krav på meddelande och samtycke för din prenumeration och butik.
      </p>
      <p>
        En gratis provperiod som introduktionserbjudande finns endast om StoreKit identifierar dig som behörig för
        det visade erbjudandet. En provperiod utlovas inte till alla nya användare. Kontrollera Apples bekräftelse och
        sista dag för uppsägning. Apple rekommenderar att du säger upp en provperiod minst 24 timmar innan den slutar
        om du inte vill att den förnyas. Efter ett erbjudande förnyas prenumerationen enligt de villkor som Apple
        visar, om den inte sägs upp. Landsspecifika regler för uppsägning och tvingande rättigheter fortsätter
        att gälla.
      </p>
      <p>
        Livstidsåtkomst erbjuds inte som en offentlig plan för direktköp. Giltiga presentkoder kan
        ge livstids- eller annan Pro-åtkomst där sådana erbjuds; inlösningsbekräftelsen avgör
        erbjudandet, eventuell avgift och dess varaktighet. Livstidsmedlemskap förnyas inte i sig.
        Att lösa in det säger inte upp en separat befintlig månads- eller årsprenumeration.
      </p>

      <h2>4. Hantera, säga upp, återställa eller begära återbetalning</h2>
      {/* 审校：§4 菜单路径。1.1.1 没有瑞典语界面，菜单显示英文，因此 Inställningar / Profil 后附英文原名；“Your Mapvoy Pro” 与 “Manage or Cancel Subscription” 在 App 瑞典语词条中查不到对应项，保留英文原名加引号。当前 App 中对应界面的瑞典语为页面标题 “Mapvoy Pro” 与按钮 “Hantera prenumeration”（英文 Manage Subscription），与英文源的 “Manage or Cancel Subscription” 也不一致，请一并确认。 */}
      <p>
        I version 1.1.1 öppnar du Inställningar (Settings) → Profil (Profile) → ”Your Mapvoy Pro” → ”Manage or Cancel Subscription”
        för att öppna Apples hanteringspanel direkt. Du kan också öppna Inställningar på iPhone → ditt
        namn → Prenumerationer → Mapvoy och följa Apples instruktioner för uppsägning. Använd det
        Apple-konto som är kopplat till köpet. När åtkomsten upphör visas av Apple och kan
        bero på erbjudandet och din region. Att ta bort eller avlasta Mapvoy, radera lokal data
        eller lösa in en present säger inte upp en befintlig prenumeration. Se Apples{' '}
        <a href="https://support.apple.com/sv-se/118428" target="_blank" rel="noreferrer">instruktioner för uppsägning</a>.
      </p>
      <p>
        Använd Återställ köp i appen för att återfå tillgängliga rättigheter till köpt innehåll som är kopplade till ditt Apple-köp.
        Att återställa köp återställer inte din lokala resedatabas eller externa
        säkerhetskopior.
      </p>
      {/* 审校：§4 “statutory withdrawal, cancellation, refund, or other remedy”：withdrawal 译为 ångerrätt（distansavtalslagen 用语），cancellation 译为 uppsägning，remedy 译为 rättsmedel。瑞典消费者法对“瑕疵救济”通常称 påföljder（konsumentköplagen），rättsmedel 偏程序法含义；请确认取哪一个，并与开头段 “rights or remedies” 保持一致。 */}
      <p>
        För ett köp som debiteras av Apple begär du återbetalning på{' '}
        <a href="https://reportaproblem.apple.com" target="_blank" rel="noreferrer">reportaproblem.apple.com</a>.
        Apples återbetalningsprocess ersätter eller begränsar inte någon lagstadgad ångerrätt,
        uppsägning, återbetalning eller något annat rättsmedel som du kan ha. Kontakta oss om du behöver hjälp med
        appen eller en förfrågan om konsumenträttigheter. Vi garanterar inte att varje begäran ger rätt till
        återbetalning. Se Apples{' '}
        <a href="https://support.apple.com/sv-se/118223" target="_blank" rel="noreferrer">information om återbetalning</a>.
      </p>

      {/* 审校：德国 / 奥地利段描述的是德奥法下的撤回权（Widerrufsrecht），本稿用 ångerrätt 对译；“transaction-withdrawal option” 译为 alternativ för att frånträda en transaktion，“valid loss of the right for immediate digital delivery” 译为 giltigt bortfall av rätten vid omedelbar digital leverans。Apple 德奥条款链接保持原样。请确认用词。 */}
      <p>
        <strong>Tyskland och Österrike – lagstadgad ångerrätt:</strong> För köp som debiteras av Apple
        beskriver Apples nuvarande villkor ett alternativ för att frånträda en transaktion i köphistoriken för ditt Apple-konto.
        Där ångerrätt gäller väljer du beställningen, väljer det alternativet
        och följer bekräftelsestegen; Apple uppger att ett mottagningsbevis skickas via e-post.
        Detta är skilt från att avbryta förnyelsen av en prenumeration. Tillämpliga tidsfrister och villkor,
        inklusive ett eventuellt giltigt bortfall av rätten vid omedelbar digital leverans, förklaras i Apples{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/de/terms.html" target="_blank" rel="noreferrer">tyska villkor</a>{' '}
        och{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/at/terms.html" target="_blank" rel="noreferrer">österrikiska villkor</a>.
        Kontakta oss för support för appen eller frågor om dina tvingande rättigheter.
      </p>

      <h2>5. Tvingande rättigheter och ändringar</h2>
      {/* 审校：§5 “guarantees” 指澳大利亚 / 新西兰消费者法中的 consumer guarantees，译为 garantier；瑞典消费者法对应概念是 reklamationsrätt / fel i varan，没有 “法定保证” 的直接对等词。“blanket warranty exclusion or liability cap” 译为 generell garantifriskrivning eller ansvarsbegränsning。请确认。 */}
      <p>
        Tvingande konsumentskydd, garantier och rättsmedel gäller. Det omfattar rättigheter enligt
        tillämplig EU-lagstiftning och brittisk lagstiftning samt australisk och nyzeeländsk konsumentlagstiftning där den är relevant, och
        rättigheter på andra håll som inte lagligen kan uteslutas. Inget här innebär en exklusiv
        behörig domstol i Kalifornien, ett avstående från dessa rättigheter eller att rätten att vända sig till behöriga lokala domstolar
        eller ett lagstadgat tvistlösningsförfarande tas bort.
      </p>
      <p>
        Vi strävar efter att underhålla appen, men kan inte lova att genererad text, kartdata från tredje part
        eller varje funktion alltid kommer att vara tillgänglig eller felfri. Tillämpliga garantier och skyldigheter
        gäller fortfarande. Bestämmelserna om programvarulicensen i Standard EULA förblir underkastade dess villkor
        och tvingande lokal lag; detta kompletterande meddelande skapar ingen ytterligare generell garantifriskrivning
        eller ansvarsbegränsning.
      </p>
      <p>
        Om villkoren eller betalda funktioner ändras väsentligt lämnar vi lämpligt meddelande och inhämtar
        godkännande där det krävs. Ett publicerat datum ändrar inte i sig befintliga köpvillkor
        och utgör inte samtycke till ytterligare behandling av personuppgifter.
      </p>
      <p>
        För månads- och årsprenumerationer på Pro där fransk konsumentlagstiftning gäller, se
        informationen om den lagstadgade garantin i avsnitt 5.1 i{' '}
        <NavLink to={productPath('/terms/fr')} navigate={navigate} hrefLang="fr" lang="fr">conditions en français</NavLink> (villkoren på franska).
        Informationen förkortar inte åtkomst som har beviljats genom en presentkod. Du kan kontakta Vertex Horizon Inc.
        via uppgifterna nedan med garantiärenden som gäller appen; Apples förfaranden för köp och
        återbetalning som debiteras av Apple finns fortfarande tillgängliga enligt avsnitt 4.
      </p>

      <h2>6. Kontakt och tredjepartsinformation</h2>
      <p><strong>Vertex Horizon Inc.</strong></p>
      <p>
        <strong>E-post:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Postadress:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Telefon (företag):</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      {/* 审校：§6 公司注册段同隐私政策 §10：职务 “President and Chief Executive Officer” 保留英文，不直译为 verkställande direktör / styrelseordförande。请确认。 */}
      <p>
        Bolaget registrerades i Delaware, USA, den 17 februari 2026. Registreringsmyndighet:
        Delaware Secretary of State, Division of Corporations. Registreringsnummer i Delaware (file number): 10514361.
        Företräds av Guikai Huang, President and Chief Executive Officer.
      </p>
      <p>
        Se Inställningar → Om → Tredjepartsinformation i appen för licenser och upphovsangivelser för ingående
        komponenter och resurser. Att dessa resurser används innebär inte att deras upphovspersoner
        står bakom appen.
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/privacy/sv')} navigate={navigate}>Integritetspolicy</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Support</NavLink>
        </span>
      </div>
    </article>
  )
}
