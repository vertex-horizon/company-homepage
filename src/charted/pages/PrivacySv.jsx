import OptionalTransferDetails from './OptionalTransferDetails.jsx'
import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：瑞典语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）；2026-12-20 按英文源修订同步：§4.2 EU/EEA、英国传输依据，条款版本号与菜单路径，Apple Account。
 *
 * 发布条件：当地懂法律的审校者审校通过、删除本页的 LegalDraftNotice、routeMetadata 里本页 draft 改为 false
 * 之后才算发布；在此之前本页只在 dev 预览可见。英文 Privacy.jsx 是事实与义务的权威来源，
 * 本页逐句翻译，不增删法律实质、不按瑞典本地化法律内容（针对加拿大、新西兰等的段落照译保留）。
 *
 * 用语：称呼用 du；GDPR 术语按 dataskyddsförordningen 瑞典语官方版（personuppgiftsansvarig、
 * personuppgiftsbiträde、berättigat intresse、samtycke、tillsynsmyndighet）。App 菜单名与 App 瑞典语界面一致
 * （见 life-footprints Scripts/Localization/translations/sv/GLOSSARY.md）。
 * 正文里的 {/* 审校：… *\/} 注释是法务审校项，审校结束后连同横幅一起删除。
 */
export default function PrivacySv({ navigate }) {
  return (
    <article className="c-doc" lang="sv">
      <header>
        <h1>Integritetspolicy</h1>
        <div className="c-doc-meta">
          <span><strong>Senast uppdaterad:</strong> 20 december 2026</span>
          <span><strong>Gäller från:</strong> 1 oktober 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/privacy">Maskinöversatt utkast som väntar på juridisk granskning och ännu inte gäller. Tills vidare gäller den engelska versionen.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Appens namn:</strong> Mapvoy. Leverantör är Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="privacy" current="privacySv" navigate={navigate} />

      <p>
        Mapvoy utvecklas av <strong>Vertex Horizon Inc.</strong> (”vi”, ”oss”, ”vår”).
        Denna integritetspolicy förklarar vilka uppgifter Mapvoy samlar in, hur de används
        och vilka val du har.
      </p>
      <p>
        <strong>Versionsinformation:</strong> Olika installerade versioner kan ha olika integritetsinställningar och standardinställningar för delning.
        Beskrivningarna nedan skiljer mellan den äldre versionen 1.1 och versioner med integritetsuppdateringen.
        Kontrollera vilken version av appen du har installerad och dina delningsinställningar. En uppdatering av denna
        information ändrar inte hur en äldre installerad version av appen fungerar.
      </p>

      <div className="c-doc-summary">
        <strong>Kortversionen:</strong> Mapvoy är en app med integriteten i fokus.
        Vi driver ingen backend som lagrar ditt bildbibliotek eller din lokala resedatabas, och vi har
        inga fjärrkopior av dem. Apples tjänster
        behandlar kart- och adressförfrågningar. Vi använder Apple och RevenueCat för köp, Firebase och
        Sentry för diagnostik och valfri användningsanalys. Dessa tjänster tar emot tekniska
        identifierare och de uppgifter som beskrivs nedan. Vi tar inte emot ditt Apple-konto eller dina betalningsuppgifter.
      </div>

      <h2>1. Uppgifter som vi behandlar på enheten</h2>
      <p>
        När du använder Mapvoy läser appen följande uppgifter från din enhet.{' '}
        <strong>Ditt bildbibliotek och din resedatabas lagras lokalt</strong>:
      </p>

      <h3>1.1 Metadata i bildbiblioteket</h3>
      <ul>
        <li><strong>Vad:</strong> GPS-koordinater (latitud/longitud), tidsstämplar och kamerainformation som är inbäddad i dina bilder (EXIF-metadata).</li>
        <li><strong>Varför:</strong> För att placera dina bilder på globen och upptäcka dina resor automatiskt.</li>
        <li><strong>Lagring och förfrågningar:</strong> Bildmetadata lagras i Mapvoys lokala databas. När du begär platsinformation eller kartor kan Apples geokodnings- och karttjänster ta emot de koordinater eller det kartområde som behövs för att besvara förfrågan.</li>
        <li><strong>Hur länge:</strong> Tills du raderar lokala poster eller tar bort appen. Om du avlastar appen behålls dess dokument och data. Att ta bort appen raderar inte originalen i appen Bilder, exporter som du har sparat på annat håll eller kopior i enhets- eller systemsäkerhetskopior; hantera dem separat via Apple eller den lagringstjänst du har valt.</li>
        <li><strong>Bilddata:</strong> Mapvoy får åtkomst till bilder via Apples PhotoKit för bläddring, lokal motiv- och kvalitetsanalys samt höjdpunkter. Appen Bilder kan hämta iCloud-bilder vid behov. Begränsad åtkomst begränsar vilka bilder som är tillgängliga för appen. Vi laddar inte upp ditt bildbibliotek till våra servrar. Du styr själv all export och delning som du initierar.</li>
      </ul>

      <h3>1.2 Enhetens plats</h3>
      <ul>
        <li><strong>Vad:</strong> Din aktuella plats när du använder platsfunktioner, till exempel när din position visas på kartan. Den kan vara exakt om du har aktiverat Exakt platsinformation i iOS; annars tillhandahåller iOS en ungefärlig plats.</li>
        <li><strong>Varför:</strong> För att visa din aktuella position på globen.</li>
        <li><strong>Behandling:</strong> Appen använder platsen lokalt; Apples kart- och geokodningstjänster kan behandla en förfrågan om en plats eller ett kartområde när du använder dessa funktioner.</li>
        <li><strong>Behörighet:</strong> Mapvoy begär endast behörigheten ”När appen används”. Vi begär inte ”Alltid” eller platsåtkomst i bakgrunden. Du kan ändra platsbehörighet och precision i Inställningar i iOS.</li>
      </ul>

      <h3>1.3 Mikrofon och taligenkänning (valfritt)</h3>
      <ul>
        <li><strong>Vad:</strong> Röstinmatning för sökning bland resor.</li>
        <li><strong>Varför:</strong> För att omvandla det du säger till sökningar.</li>
        <li><strong>Behandling och versionsgräns:</strong> Den äldre versionen 1.1 använder Apples taligenkänning utan att kräva igenkänning på enheten; Apple kan behandla ditt ljud på sina servrar. I versioner med integritetsuppdateringen kräver röstsökning att Apples taligenkänning på enheten stöds för det aktuella språket, och ljudet behandlas lokalt. Om den inte är tillgänglig kan du söka med tangentbordet; appen faller inte tillbaka på igenkänning via server. Apples integritetsvillkor gäller för dess taltjänst.</li>
        <li><strong>Behörighet:</strong> Begärs endast om du trycker på mikrofonknappen.</li>
      </ul>

      <h3>1.4 AI-genererat innehåll (Apple Foundation Models)</h3>
      <ul>
        <li><strong>Vad:</strong> Där det är tillgängligt använder Mapvoy Apples Foundation Models på enheten för att generera reseberättelser utifrån lokal reseinformation.</li>
        <li><strong>Varför:</strong> För att skriva en poetisk sammanfattning av varje resa.</li>
        <li><strong>Var det stannar:</strong> Genereringen körs på din enhet. Mapvoy skickar inte dina instruktioner (prompter), bilder eller din resedatabas till en AI-tjänst i molnet. Du kan välja att dela genererad text eller exporterat innehåll med andra appar.</li>
        <li><strong>Tillgänglighet:</strong> Genererad text kräver iOS 26 eller senare, en enhet som stöds samt att Apple Intelligence är tillgängligt för ditt språk och din region och att modellerna är redo. Annars använder Mapvoy lokala mallbaserade sammanfattningar. Pro aktiverar inte Apple Intelligence.</li>
      </ul>

      <h2>2. Uppgifter som skickas från enheten (begränsat)</h2>

      <h3>2.1 Krasch- och feldiagnostik (Firebase Crashlytics och Sentry)</h3>
      <ul>
        <li><strong>Vad:</strong> Kraschspår, icke-fatala fel, tillfällen då appen hänger sig, versioner av appen och operativsystemet, enhetsinformation, installationsidentifierare och tekniskt sammanhang, till exempel den aktuella skärmen och diagnostik för nätverksförfrågningar.</li>
        <li><strong>Varför:</strong> För att diagnostisera fel och förbättra tillförlitligheten. Rapporter kan kopplas till en installation eller enhet.</li>
        {/* 审校：§2.1 起各处 App 菜单路径（Inställningar → Integritet och säkerhet → Dela kraschrapporter 等）按 App 当前瑞典语界面翻译。瑞典语界面从 1.3.x 才有，1.1 / 1.1.1 等旧版本显示英文菜单名（Settings → Privacy & Security → Share Crash Reports）。是否需要在首次出现处附英文原名，请审校决定；本稿未添加。 */}
        <li><strong>Kontroll:</strong> I den äldre versionen 1.1 är kraschrapportering aktiverad som standard, med förbehåll för din sparade inställning. I versioner med integritetsuppdateringen är kraschrapportering i App Store-versionen avaktiverad som standard, och delning kräver att du uttryckligen väljer att delta (opt-in). Du kan ändra Dela kraschrapporter under Inställningar → Integritet och säkerhet. Om du stänger av det upphör motsvarande framtida delning; rapporter som redan har tagits emot raderas inte.</li>
        <li><strong>Beteende efter integritetsuppdateringen:</strong> En äldre inställning som var aktiverad som standard behandlas inte som samtycke. Firebase initieras med analys- och kraschinsamling avaktiverade; respektive uttryckligt delningsval och rensningen av väntande data styr insamlingen. Att SDK:n initieras är inget löfte om att ingen trafik alls går till tjänsten. Lokala diagnostikposter laddas inte upp automatiskt bara för att de finns på din enhet.</li>
        <li><strong>Bilder:</strong> Session Replay är avaktiverat i App Store-versionen. Mapvoy bifogar inte bilder från bildbiblioteket till dessa rapporter.</li>
        <li><strong>Leverantörer:</strong> <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase</a> och <a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Sentry</a>.</li>
      </ul>

      <h3>2.2 Prestandadiagnostik</h3>
      <ul>
        <li><strong>Vad:</strong> Tider för start och åtgärder, nätverkslatens, resursanvändning samt enhets- och appinformation. Version 1.1 kan använda Firebase Performance, inklusive ungefärlig geografisk segmentering baserad på anslutningens IP-adress. I versioner med integritetsuppdateringen är automatisk insamling och instrumentering i Firebase Performance permanent avaktiverade.</li>
        <li><strong>Leverantörer:</strong> Version 1.1 kan använda Firebase Performance och stickprovsbaserade prestandaspårningar i Sentry. I versioner med integritetsuppdateringen är Sentrys automatiska och appskapade prestandaspårning samt Session Replay avaktiverade. Diagnostik från Apple MetricKit och lokala prestandaposter behandlas på enheten; utvalda tekniska prestandasammanfattningar använder den valfria analyskanalen.</li>
        <li><strong>Kontroll:</strong> Användningsanalys och prestandadelning är avaktiverade som standard i den äldre App Store-versionen 1.1 och i versioner med integritetsuppdateringen, med förbehåll för uttryckligen sparade inställningar. Du kan ändra Dela användningsanalys under Inställningar → Integritet och säkerhet. Om du stänger av det upphör motsvarande framtida delning och väntande apphändelser kasseras; uppgifter som en leverantör redan har tagit emot raderas inte, och förfrågningar som redan har levererats återkallas inte.</li>
      </ul>

      <h3>2.3 Användningsanalys (Firebase Analytics)</h3>
      <ul>
        <li><strong>Vad:</strong> Interaktioner med funktioner, händelser kring introduktion och prenumeration, köphändelser, appinställningar, identifierare för appinstansen och enheten samt ungefärlig plats som härleds från nätverksanslutningen. Dessa händelser innehåller inte bilder från bildbiblioteket eller de exakta GPS-fält som används för att bygga upp din resedatabas.</li>
        <li><strong>Varför:</strong> För att förstå hur funktioner används och förbättra appen. Händelser kan kopplas till samma appinstallation eller enhet.</li>
        <li><strong>Kontroll:</strong> Avaktiverad som standard i App Store-versionen; ändra Dela användningsanalys under Inställningar → Integritet och säkerhet.</li>
      </ul>

      <h3>2.4 Köp (Apple och RevenueCat)</h3>
      <ul>
        <li><strong>Vad:</strong> Apple behandlar betalningar. RevenueCat tar emot köp- och transaktionshistorik och prenumerationsstatus samt ett slumpmässigt genererat, beständigt app-användar-ID som även används som kontotoken för appen i StoreKit. Version 1.1 skickar dessutom prenumerantattribut för byggvariant, grov region och diagnostikkohort; versioner med integritetsuppdateringen tar bort dessa Mapvoy-definierade prenumerantattribut. RevenueCats och Apples SDK:er kan fortfarande ta emot vanlig information om appen, enheten, butiken/landet och anslutningen som behövs för att driva deras tjänster.</li>
        <li><strong>Varför:</strong> Validering av köp, återställning av köp, prenumerationshantering och prenumerationsanalys.</li>
        <li><strong>Kontroll:</strong> Köptjänsterna fungerar oberoende av reglaget för valfri användningsanalys. Vi tar inte emot ditt Apple-konto, dina kortuppgifter eller din faktureringsadress.</li>
      </ul>

      <p>
        I versioner före uppdateringen med köpsynkronisering vid behov initieras köptjänsterna när
        Mapvoy startar. RevenueCat kan då ta emot det beständiga
        app-användar-ID:t och teknisk information om appen, enheten och anslutningen, även om du
        inte har köpt Mapvoy Pro. I versioner med den uppdateringen kontrollerar StoreKit lokala
        rättigheter till köpt innehåll, och RevenueCat initieras när en verifierad transaktion registreras
        eller när du uttryckligen återställer köp. Det kan också ske vid start när en ofullbordad
        verifierad transaktion levereras. Dessa tjänster fungerar oberoende av den valfria
        användningsanalysen och skickar inte ditt bildbibliotek eller din lokala resedatabas till RevenueCat.
      </p>

      <h3>2.5 Appkonfiguration (Firebase Remote Config)</h3>
      <p>
        Firebase Remote Config tar emot information om appen, operativsystemet, språket, landet/regionen och
        installationen för att leverera funktionsinställningar och experiment. I den äldre versionen 1.1
        kan konfigurationsförfrågningar ske även när den valfria analysen är avaktiverad. I versioner med
        integritetsuppdateringen kräver hämtning på distans och liveuppdateringar av konfigurationen samtycke
        till användningsanalys. Rensningen av väntande data och det aktuella samtycket styr insamlingen;
        initieringen i sig är inget löfte om att ingen trafik alls går till SDK-tjänsten. När användningsanalys
        är avaktiverad eller samtycket har återkallats använder appen lokala eller förinställda
        funktionsinställningar och stoppar nya hämtningar och liveuppdateringar. Förfrågningar som redan pågår kan fortfarande nå leverantören; resultat som tas emot efter återkallelsen ignoreras. Inget bildbibliotek och ingen resedatabas ingår.
      </p>

      <h3>2.6 Offentliga kartresurser och support</h3>
      <p>
        Mapvoy hämtar offentliga terräng- och bildfiler från lagring i Backblaze B2 i
        USA (US East). Dessa förfrågningar exponerar
        din IP-adress, den begärda resursen och vanlig anslutningsinformation för
        värdleverantören. Att hämta en kartfil laddar inte upp ditt bildbibliotek eller din lokala resedatabas.
        Om du mejlar oss tar vi emot din e-postadress, ditt meddelande och eventuella bilagor som du väljer att skicka;
        skicka bara det som behövs för att lösa ditt ärende.
      </p>
      <p>
        Våra företags- och produktwebbplatser ligger på GitHub Pages, som registrerar besökarnas
        IP-adresser av säkerhetsskäl. Meddelanden som skickas till vår supportadress levereras via Googles
        e-posttjänster. Dessa leverantörer kan behandla tjänsteinformation i USA och
        andra länder där de är verksamma; var vår kontaktperson befinner sig avgör inte
        varje plats där behandling sker.
      </p>

      <h2>3. Uppgifter som vi inte samlar in</h2>
      <p>Vi samlar inte in:</p>
      <ul>
        <li>Ditt namn, din e-postadress eller ditt telefonnummer för att använda appen; om du kontaktar supporten via e-post tar vi emot adressen och de uppgifter du väljer att skicka</li>
        <li>Ett användarkonto (Mapvoy kräver ingen inloggning)</li>
        <li>Dina kontakter eller uppgifter från sociala nätverk</li>
        <li>Din webbhistorik eller andra appar som du använder</li>
        <li>Ditt bildbibliotek på våra servrar (bilderna öppnas och behandlas lokalt)</li>
        <li>Identifierare för spårning mellan appar eller webbplatser (IDFA)</li>
        <li>Din exakta plats kontinuerligt i bakgrunden</li>
      </ul>

      <h2>4. Tredjepartstjänster</h2>
      {/* 审校：§4 英文 “processors acting for us” 译为 GDPR 术语 personuppgiftsbiträden som agerar för vår räkning；“determine their own processing purposes” 按字面译为 bestämmer själva ändamålen med sin behandling，没有改写成 självständigt personuppgiftsansvariga，以免加入原文未作的法律定性。请确认是否需要统一为 GDPR 术语。 */}
      <p>
        Mapvoy använder tjänsterna nedan. Vi förblir ansvariga för ändamålen med och hanteringen av de
        personuppgifter som vi bestämmer över, inklusive förfrågningar som gäller personuppgiftsbiträden som agerar
        för vår räkning. Vissa leverantörer, till exempel Apple för betalningar och dess kontotjänster, bestämmer
        också själva ändamålen med sin behandling; deras policyer förklarar den behandlingen. Att en leverantör
        anges här innebär inte att vårt ansvar överförs eller att dina rättigheter begränsas.
      </p>

      <table>
        <thead>
          <tr>
            <th>Tjänst</th>
            <th>Ändamål</th>
            <th>Integritetspolicy</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Apple App Store</strong></td>
            <td>Distribution, köp inuti appar</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Apples integritetspolicy</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Crashlytics</strong></td>
            <td>Kraschrapporter (se §2.1)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebases integritetspolicy</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Analytics</strong></td>
            <td>Användnings- och köpanalys (se §2.3)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebases integritetspolicy</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Performance och Remote Config</strong></td>
            <td>Prestandadiagnostik och appkonfiguration (se §2.2 och §2.5)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebases integritetspolicy</a></td>
          </tr>
          <tr>
            <td><strong>Sentry</strong></td>
            <td>Krasch-, fel- och prestandadiagnostik</td>
            <td><a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Sentrys integritetspolicy</a></td>
          </tr>
          <tr>
            <td><strong>RevenueCat</strong></td>
            <td>Hantering och analys av köp och prenumerationer</td>
            <td><a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noreferrer">RevenueCats integritetspolicy</a></td>
          </tr>
          <tr>
            <td><strong>Apple Kartor (Apple Maps) och geokodning</strong></td>
            <td>Kart- och adressförfrågningar</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Apples integritetspolicy</a></td>
          </tr>
          <tr>
            <td><strong>Backblaze B2</strong></td>
            <td>Hämtning av offentliga terräng- och bildfiler (se §2.6)</td>
            <td><a href="https://www.backblaze.com/company/policy/privacy" target="_blank" rel="noreferrer">Backblazes integritetspolicy</a></td>
          </tr>
          <tr>
            <td><strong>GitHub Pages</strong></td>
            <td>Webbhotell och säkerhetsloggar (se §2.6)</td>
            <td><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noreferrer">GitHubs integritetspolicy</a></td>
          </tr>
          <tr>
            <td><strong>Googles e-posttjänster</strong></td>
            <td>Leverans av supportkorrespondens (se §2.6)</td>
            <td><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Googles integritetspolicy</a></td>
          </tr>
          <tr>
            <td><strong>Apple MetricKit</strong></td>
            <td>Prestandamått (se §2.2)</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Apples integritetspolicy</a></td>
          </tr>
        </tbody>
      </table>

      <h3>4.1 Ändamål och rättsliga grunder</h3>
      <p>
        Där EU:s eller Storbritanniens dataskyddslagstiftning gäller tillämpas följande rättsliga grunder för de
        ändamål som vi bestämmer. En behörighet i iOS styr åtkomsten till enheten; den ersätter inte i sig den
        rättsliga grunden eller de separata delningsval som beskrivs ovan.
      </p>
      <ul>
        <li><strong>Begärda appfunktioner:</strong> Behandling av lokala bild- och reseuppgifter, begärda kartor och valda exporter är nödvändig för att tillhandahålla de funktioner du begär enligt vårt avtal med dig.</li>
        <li><strong>Köp och återställning:</strong> Transaktionsidentifierare och information om rättigheter till köpt innehåll behandlas för att fullgöra vårt avtal och leverera eller återställa Pro. Uppgifter som krävs enligt tillämplig bokförings- eller annan lagstiftning behandlas för att fullgöra dessa rättsliga förpliktelser. Apple bestämmer själv de rättsliga grunderna för sin betalnings- och kontobehandling.</li>
        <li><strong>Valfri analys, prestandadelning och konfigurationsexperiment i versioner med integritetsuppdateringen:</strong> Ditt samtycke. Du kan återkalla det i Inställningar utan att förlora lokala kärnfunktioner; återkallelsen påverkar inte lagligheten av behandling som skedde innan samtycket återkallades.</li>
        <li><strong>Delning av krascher och fel:</strong> Versioner med integritetsuppdateringen bygger på ditt uttryckliga samtycke. Version 1.1 använder en inställning som är aktiverad som standard och som du kan välja bort (opt-out), med stöd av vårt berättigade intresse av att diagnostisera fel och upprätthålla appens tillförlitlighet; du kan invända och stänga av den. Denna äldre standardinställning beskrivs inte som samtycke.</li>
        <li><strong>Äldre konfiguration och säkerhet:</strong> Konfigurationen i version 1.1 bygger på vårt berättigade intresse av att leverera funktionsinställningar. Skyddet av appen och åtgärder mot missbruk bygger på våra berättigade intressen, avvägda mot dina rättigheter. I versioner med integritetsuppdateringen är fjärrkonfiguration och experiment valfria och bygger på samtycke enligt ovan; vi klassar dem inte som nödvändiga för att använda appen.</li>
        <li><strong>Support:</strong> Att besvara din förfrågan om appen eller prenumerationen är nödvändigt för att hjälpa dig enligt vårt avtal; övrig korrespondens bygger på vårt berättigade intresse av att besvara frågor. Vi sparar uppgifter när det behövs för att fullgöra rättsliga förpliktelser eller hantera rättsliga anspråk.</li>
      </ul>

      <h3>4.2 Platser för behandling och skyddsåtgärder vid överföring</h3>
      <p>
        Vertex Horizon Inc. har sitt säte i USA. Vår kontakt för integritet och support finns i
        USA; e-postleverantörer kan behandla meddelanden i andra länder.
        RevenueCat, Inc. tillhandahåller våra tjänster för köp och rättigheter till köpt innehåll i
        USA. Ditt bildbibliotek och din lokala resedatabas laddas inte upp till oss eller
        RevenueCat som en del av dessa tjänster.
      </p>
      <p>
        När Sentry-diagnostik är aktiverad lagras rapporterna i USA. Sentrys
        närstående bolag för tjänster och teknisk support kan också behandla relevant information i Österrike,
        Kanada och Nederländerna. Functional Software, Inc., som bedriver verksamhet under namnet Sentry, deltar
        för närvarande i <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Swiss–U.S. Data Privacy Framework</a> (ramverket för dataskydd mellan Schweiz och USA) för behandling i USA som omfattas av ramverket.
        Vårt personuppgiftsbiträdesavtal med Sentry innehåller standardavtalsklausuler anpassade till schweizisk
        rätt som reservlösning när ramverket inte omfattar en överföring.
      </p>
      {/* 审校：§4.2 “Swiss restricted transfers” 是瑞士 FADP 语境的说法，瑞典语没有固定对应术语；本稿译为 schweiziska överföringar … som omfattas av begränsningar（受限制的跨境传输）。“Covered transfers” 译为 överföringar … som omfattas av ramverket。请确认措辞。 */}
      <p>
        Överföringar från Schweiz till{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> i USA som omfattas av ramverket bygger på Swiss–U.S. Data Privacy Framework.
        Schweiziska överföringar till Backblaze, Inc. och RevenueCat, Inc. som omfattas av begränsningar sker
        enligt Europeiska kommissionens standardavtalsklausuler, med schweiziska anpassningar, som ingår i{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">Backblazes personuppgiftsbiträdesavtal (data processing addendum)</a> respektive{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">RevenueCats personuppgiftsbiträdesavtal (data processing addendum)</a>.
        Dessa arrangemang innebär inte att varje plats för behandling omfattas av det amerikanska ramverket
        eller att Vertex Horizon Inc. självt är certifierat.
      </p>
      {/* 审校：§4.2 EU/EEA、英国到美国传输段为 2026-12-20 英文源新增，机翻待审。 */}
      <p>
        När dataskyddslagstiftningen i EU/EES eller Storbritannien är tillämplig används följande skyddsåtgärder
        vid överföringar till mottagare i USA. Överföringar som omfattas av ramverket till{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> (för Firebase, Google Analytics och den e-posttjänst i Google Workspace som levererar vår supportkorrespondens) och till{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Functional Software, Inc. (Sentry)</a> bygger på
        EU–U.S. Data Privacy Framework (ramverket för dataskydd mellan EU och USA) och, för uppgifter från
        Storbritannien, på dess brittiska tillägg (UK Extension). Deras personuppgiftsbiträdesavtal med oss
        innehåller Europeiska kommissionens standardavtalsklausuler, för uppgifter från Storbritannien med det
        brittiska tillägget om internationella dataöverföringar (UK International Data Transfer Addendum), som
        reservlösning när ramverket inte omfattar en överföring.
        Överföringar till Backblaze, Inc. för nedladdning av offentliga kartfiler omfattas av Europeiska
        kommissionens standardavtalsklausuler, för uppgifter från Storbritannien ändrade genom det brittiska
        tillägget (UK Addendum), enligt{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">Backblazes personuppgiftsbiträdesavtal (data processing addendum)</a>. RevenueCat, Inc. deltar inte i ramverket; överföringar från EU/EES
        till RevenueCat omfattas av Europeiska kommissionens standardavtalsklausuler, och överföringar från
        Storbritannien av det brittiska tillägget (UK Addendum) till dessa klausuler, som ingår i{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">RevenueCats personuppgiftsbiträdesavtal (data processing addendum)</a>.
        Enligt{' '}
        <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Apples integritetspolicy</a> är Apple Distribution International Limited i Irland
        personuppgiftsansvarig för personuppgifter om personer i EES, Storbritannien och Schweiz, och Apples
        internationella överföringar regleras av standardavtalsklausuler. Dessa arrangemang innebär inte att
        Vertex Horizon Inc. självt är certifierat enligt Data Privacy Framework. Ditt bildbibliotek, din lokala
        resedatabas och behandlingen med Foundation Models på enheten ingår inte i dessa överföringar.
      </p>
      <p>
        Googles tjänster involverar Google LLC i USA och kan innefatta behandling i andra
        länder eller territorier. Google publicerar tjänstespecifik information om{' '}
        <a href="https://business.safety.google/adssubprocessors/" target="_blank" rel="noreferrer">var leverantörerna av Analytics finns</a>,{' '}
        <a href="https://firebase.google.com/support/privacy#data_storage_and_processing_locations" target="_blank" rel="noreferrer">Firebases globala platser för behandling</a> och{' '}
        <a href="https://firebase.google.com/terms/subprocessors" target="_blank" rel="noreferrer">supportleverantörer</a>, samt{' '}
        <a href="https://workspace.google.com/terms/subprocessors/" target="_blank" rel="noreferrer">länder för behandling och support i Workspace</a>.
        Dessa beskriver möjliga platser för tjänsterna; dina uppgifter behandlas inte nödvändigtvis på varje
        angiven plats. De orter där leverantörerna av Analytics har sina bolag är inte fasta lagringsplatser för data.
        De andra resurs- och webbplatsleverantörer som beskrivs i denna policy kan också behandla
        anslutningsinformation utanför ditt land.
        Du kan kontakta oss för att få veta vilka tjänstespecifika platser för behandling och skyddsåtgärder som är
        relevanta för dina uppgifter, och begära en kopia av tillämpliga skyddsåtgärder där sådana finns, med
        de maskeringar som behövs för att skydda andra personers uppgifter och konfidentiella villkor.
      </p>

      <h3>4.3 Lagringstid</h3>
      <ul>
        <li><strong>Lokalt innehåll:</strong> Lagras tills du raderar de aktuella lokala uppgifterna eller tar bort appen, med förbehåll för separata exporter, säkerhetskopior av enheten och avlastning enligt §1.1. Cachade bilder kan rensas tidigare.</li>
        <li><strong>Diagnostik och analys:</strong> Lagringstiden beror på leverantörernas aktiva inställningar och den tid som behövs för att utreda fel eller utvärdera användningen av den aktuella funktionen. Vi raderar eller anonymiserar poster när de inte längre behövs för dessa ändamål, om inte en rättslig förpliktelse eller ett pågående anspråk kräver att de sparas. Att stänga av delning stoppar motsvarande framtida delning; det är ingen begäran om radering av tidigare poster.</li>
        <li><strong>Inställningar i Google Analytics:</strong> Enligt kontroll den 1 oktober 2026 är lagringstiden för användar- och händelsedata inställd på 14 månader. Timern för användardata nollställs vid ny aktivitet, så data som är kopplade till en aktiv användaridentifierare kan finnas kvar längre. Inställningen begränsar inte de flesta aggregerade standardrapporter eller oberoende kopior i andra tjänster. <a href="https://support.google.com/analytics/answer/7667196?hl=en" target="_blank" rel="noreferrer">Google förklarar dessa begränsningar</a>. En ändrad delningsinställning raderar inte i sig dessa tidigare poster.</li>
        <li><strong>Köpposter:</strong> Sparas så länge det behövs för att tillhandahålla och återställa rättigheter till köpt innehåll och hantera återbetalningar eller tvister, samt under en eventuell tillämplig lagstadgad arkiveringstid. Apple bestämmer själv lagringstiden för sina egna betalningsposter.</li>
        <li><strong>Support:</strong> Sparas medan ditt ärende och eventuell nödvändig uppföljning hanteras och raderas sedan när de inte längre behövs, utom poster som krävs för rättsliga förpliktelser eller anspråk.</li>
      </ul>
      <p>
        Vi utlovar inte en enda lagringstid för alla leverantörers system. Kontakta oss för att få veta de
        aktuella inställningarna eller för att begära radering av poster som gäller dig. Kopior i leverantörers
        system för säkerhetskopiering kan finnas kvar tills systemens normala raderingscykler har slutförts;
        lagstadgade undantag för lagring förklaras när de gäller din begäran.
      </p>

      <OptionalTransferDetails language="sv" />

      <h2>5. Köp inuti appen (Mapvoy Pro)</h2>
      <p>
        Mapvoy erbjuder prenumerationsprodukter (”Mapvoy Pro”). Prenumerationstransaktioner hanteras av Apple.
        RevenueCat behandlar den transaktionshistorik, den prenumerationsstatus och de appidentifierare som beskrivs i §2.4.
        Vi ser inte ditt Apple-konto, din betalningsmetod eller din faktureringsadress.
      </p>
      <p>Så här hanterar eller säger du upp din prenumeration:</p>
      <ol>
        <li>Öppna appen Inställningar på din iPhone</li>
        <li>Tryck på ditt namn högst upp</li>
        <li>Tryck på <strong>Prenumerationer</strong></li>
        <li>Välj Mapvoy</li>
      </ol>
      <p>
        Apples återbetalningsprocess gäller utan att begränsa tvingande konsumenträttigheter.
        Se <a href="https://support.apple.com/sv-se/HT202039" target="_blank" rel="noreferrer">Apple-prenumerationer</a>.
      </p>

      <h2>6. Barns integritet</h2>
      <p>
        Mapvoy riktar sig inte till barn under 13 år. Om du tror att ett barn har lämnat personuppgifter
        till oss, kontakta oss så att vi kan utreda och hantera ärendet.
      </p>
      <p>
        Lokala regler kan ange en högre ålder för att självständigt samtycka till valfri datadelning.
        I versioner med den regionala delningsbekräftelsen ombeds du, när du aktiverar användningsanalys eller
        kraschrapporter, att bekräfta att du kan samtycka själv enligt reglerna där
        du bor. Om du inte kan bekräfta det ska du låta delningen vara avstängd; lokala kärnfunktioner är fortfarande tillgängliga.
        Bekräftelsen registrerar endast informationens version och tidpunkt på din enhet. Den samlar inte in
        din födelsedag eller ditt land, skickas inte till någon analystjänst och är inte ett verifierat bevis på ålder
        eller föräldrars tillstånd. En äldre sparad delningsinställning behandlas inte som en ny bekräftelse.
      </p>
      <p>
        För denna valfria delning är åldern för att samtycka på egen hand 13 år i Sverige, Finland och Portugal,
        14 år i Österrike och Italien, 15 år i Danmark och Tjeckien och 16 år i Tyskland och Nederländerna. Under den åldern ska du låta valfri delning vara avstängd.
        Dessa åldersgränser höjer inte åldern för att använda Mapvoys lokala funktioner. Du kan alltid
        stänga av delning; åldersgränserna hindrar dig inte från att kontakta oss för att återkalla samtycke
        eller ställa frågor om dina integritetsrättigheter.
      </p>

      <h2>7. Dina rättigheter</h2>
      <p>
        Du kan hantera lokal appdata och delningsinställningar på din enhet. Vid frågor eller förfrågningar
        om uppgifter som vi behandlar eller som leverantörer behandlar för vår räkning kan du kontakta oss på adressen nedan.
        Beroende på tillämplig lag kan du begära tillgång, rättelse, radering, begränsning av behandling eller
        dataportabilitet, invända mot behandling som grundas på berättigat intresse och återkalla samtycke utan att det påverkar
        lagligheten av tidigare behandling. Dessa rättigheter har rättsliga begränsningar, som vi förklarar
        om de blir aktuella. Vi fattar inga beslut om dig som enbart grundas på automatiserad behandling och som har
        rättsliga följder eller på liknande sätt i betydande grad påverkar dig.
      </p>
      <ul>
        <li><strong>Lokal data:</strong> Dina sparade resor finns i Mapvoy. Vi har ingen fjärrkopia av ditt bildbibliotek eller din resedatabas och kan inte radera dessa lokala poster från en server. Hantera dem på din enhet med inställningarna nedan.</li>
        <li><strong>Radering:</strong> Använd Inställningar → Datahantering för lokala inställningar, eller ta bort appen. Avlastning behåller data. Ingen av åtgärderna raderar bilder, externa exporter/säkerhetskopior, Apple-prenumerationer, köpposter eller diagnostik som leverantörer redan har tagit emot. Förfrågningar till oss gäller endast poster som vi faktiskt har eller som leverantörer behandlar för vår räkning, till exempel supportkorrespondens, köpposter eller diagnostik. Vi hanterar dem enligt tillämpliga rättigheter och lagringsskyldigheter; vi förklarar om ingen matchande post finns eller om ett lagstadgat krav på lagring gäller. Förfrågningar om Apple-konto eller betalningar kan också riktas till Apple.</li>
        <li><strong>Export:</strong> Inställningar → Datahantering → Exportera data erbjuder utvalda data i JSON, CSV eller GPX. Filerna är inte en fullständig säkerhetskopia som kan återställas och innehåller inte originalbildfiler eller alla ändringar/inställningar. I versioner med integritetsuppdateringen bevarar den separata funktionen Säkerhetskopiering och återställning de personliga poster som den stöder; den kopierar inte originalfiler från Bilder eller varje inställning.</li>
        <li><strong>Delningsinställningar:</strong> Inställningar → Integritet och säkerhet → Dela användningsanalys / Dela kraschrapporter. Om du stänger av dem upphör motsvarande delning; rapporter som redan har tagits emot raderas inte.</li>
      </ul>
      <p>
        Förfrågningar om rättigheter enligt EU:s eller Storbritanniens regler besvarar vi utan onödigt dröjsmål och normalt inom en
        kalendermånad. Om lagen tillåter en förlängning på grund av komplexitet eller flera förfrågningar kan vi förlänga tiden
        med högst två ytterligare månader och förklarar i så fall skälet inom den första månaden. Vi kan be om
        proportionerliga uppgifter för att kontrollera din identitet eller identifiera de aktuella installationsposterna.
        Mejla inte ditt bildbibliotek eller hela din platshistorik bara för att göra en förfrågan.
      </p>
      {/* 审校：§7 加拿大段 “You may contact us in English or French” 照译（engelska eller franska），未加入瑞典语。是否在审校发布时说明可用瑞典语联系，属内容变更，请法务与运营方决定。 */}
      <p>
        Förfrågningar om tillgång och rättelse enligt kanadensisk lag besvarar vi inom den tid som krävs enligt
        tillämplig federal eller provinsiell lag, normalt 30 dagar. Förfrågningar om tillgång och rättelse från Québec
        besvarar vi skriftligen inom 30 dagar. Vi förklarar varje avslag och den möjlighet till omprövning
        som finns. En förlängning gäller endast där den relevanta lagen tillåter det och vi lämnar
        det meddelande som krävs. Du kan kontakta oss på engelska eller franska.
      </p>
      {/* 审校：§7 / §10 “privacy officer” 译为 integritetsansvarig（中性定式 integritetsansvariga），刻意不用 dataskyddsombud——后者是 GDPR 第 37 条的法定数据保护官，英文原文并未声称已任命 DPO。请确认。 */}
      <p>
        Om du vill framföra ett integritetsklagomål, även från Québec, mejlar du vår integritetsansvariga (privacy officer) på
        adressen nedan och beskriver vad det gäller. Vi utreder ärendet på lämpligt sätt, håller dig informerad
        om hur det fortskrider och meddelar resultatet utan onödigt dröjsmål. Klagomål enligt brittisk
        dataskyddslagstiftning bekräftar vi inom 30 dagar. Inget särskilt formulär eller betald tjänst krävs.
      </p>
      <p>
        Du kan lämna klagomål till den lokala tillsynsmyndigheten för dataskydd eller söka rättslig prövning i domstol. I Storbritannien
        kontaktar du <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">Information Commissioner’s Office</a>;
        i Irland kontaktar du <a href="https://www.dataprotection.ie/en/individuals/exercising-your-rights/complaints-handling-investigations-and-enforcement-individuals" target="_blank" rel="noreferrer">Data Protection Commission</a>.
        Du kan också kontakta <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer">CNIL (Frankrike)</a>,{' '}
        <a href="https://cnpd.public.lu/en/particuliers/faire-valoir/formulaire-plainte.html" target="_blank" rel="noreferrer">CNPD (Luxemburg)</a>,{' '}
        <a href="https://idpc.org.mt/for-individuals/" target="_blank" rel="noreferrer">IDPC (Malta)</a>,{' '}
        <a href="https://www.edoeb.admin.ch/en" target="_blank" rel="noreferrer">FDPIC (Schweiz)</a> eller den behöriga kanadensiska federala eller provinsiella myndigheten.
        Du behöver inte avstå från dessa rättigheter för att först kontakta oss.
      </p>
      <p>
        Vid frågor: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <p>
        Förfrågningar om tillgång eller rättelse enligt Nya Zeelands Privacy Act fattar vi beslut om och meddelar
        så snart det är rimligen möjligt och inom 20 arbetsdagar, om inte en laglig
        förlängning gäller. Om vi förlänger tiden meddelar vi dig inom dessa 20 arbetsdagar,
        förklarar skälet och den nya tidsramen och berättar hur du kan klaga till{' '}
        <a href="https://www.privacy.org.nz/your-rights/making-a-complaint/" target="_blank" rel="noreferrer">Nya Zeelands integritetskommissionär (Privacy Commissioner)</a>.
      </p>
      <h2>8. Datasäkerhet</h2>
      <ul>
        <li>Dina bilder, platser och resedata lagras på din enhet och skyddas av sandlådeisoleringen i iOS.</li>
        <li>All nätverkstrafik som Mapvoy faktiskt genererar använder HTTPS/TLS.</li>
        <li>Vi begränsar delning utanför enheten till de ändamål som beskrivs ovan. Ingen metod för lagring eller överföring är riskfri. Håll din enhet, dina säkerhetskopior och exporterade platsposter säkra, och kontrollera mottagaren innan du delar.</li>
      </ul>

      <h2>9. Ändringar i denna policy</h2>
      <p>
        Vi kan komma att uppdatera denna integritetspolicy. Datumet ”Senast uppdaterad” högst upp visar den senaste ändringen.
        Väsentliga ändringar meddelas via ett meddelande i appen.
      </p>

      <h2>10. Kontakt</h2>
      <p>
        Vår integritetsansvariga hanterar frågor och förfrågningar om dataskydd, även från
        Singapore. Du når den integritetsansvariga på <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      <p>
        <strong>E-post:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Personuppgiftsansvarig:</strong> Vertex Horizon Inc.<br />
        <strong>Postadress:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Telefon (företag):</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      {/* 审校：§10 公司注册段：“file number” 译为 registreringsnummer 并附英文；职务 “President and Chief Executive Officer” 保留英文，因美国公司职务与瑞典 aktiebolagslagen 下的 verkställande direktör / styrelseordförande 不是一一对应，直译可能误导。请确认。 */}
      <p>
        Bolaget registrerades i Delaware, USA, den 17 februari 2026. Registreringsmyndighet:
        Delaware Secretary of State, Division of Corporations. Registreringsnummer i Delaware (file number): 10514361.
        Företräds av Guikai Huang, President and Chief Executive Officer.
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/terms/sv')} navigate={navigate}>Användarvillkor</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Support</NavLink>
        </span>
      </div>
    </article>
  )
}
