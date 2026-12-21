import OptionalTransferDetails from './OptionalTransferDetails.jsx'
import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：丹麦语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）；2026-12-20 按英文源修订同步：§4.2 EU/EEA、英国传输依据，条款版本号与菜单路径，Apple Account。
 *
 * 发布条件：当地懂丹麦数据保护法与消费者法的人审校通过、删除下方 LegalDraftNotice、
 * routeMetadata 里本页 draft 改为 false 之后才算发布。英文 Privacy.jsx 是事实与义务的权威来源，
 * 本页只做逐句翻译，不按丹麦「本地化」法律内容（不新增丹麦条款，也不删针对其他国家的段落）。
 *
 * 译法约定：语体 du；GDPR 用语取丹麦语官方版 databeskyttelsesforordningen（dataansvarlig、databehandler、
 * legitim interesse、samtykke、den registrerede、standardkontraktbestemmelser）。App 菜单名取 claude/l10n-da-75bd83
 * 分支的 .xcstrings 丹麦语值（Indstillinger → Privatliv & sikkerhed → Del brugsanalyse / Del nedbrudsrapporter、
 * Data、Eksporter data、Sikkerhedskopi & gendannelse）；iOS 系统用语取 iOS 26.2 运行时 da.lproj
 * （Præcis lokalitet、Ved brug af appen、Altid、Begrænset adgang、Abonnementer、Fjern app = Offload App）。
 * 文中 {/* 审校：… *\/} 注释是汇总给法务的审校项。
 */
export default function PrivacyDa({ navigate }) {
  return (
    <article className="c-doc" lang="da">
      <header>
        <h1>Privatlivspolitik</h1>
        <div className="c-doc-meta">
          <span><strong>Sidst opdateret:</strong> 20. december 2026</span>
          <span><strong>Ikrafttrædelsesdato:</strong> 1. oktober 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/privacy">Maskinoversat udkast, der afventer juridisk gennemgang og endnu ikke er gældende; indtil videre gælder den engelske version.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Appens navn:</strong> Mapvoy. Udbyderen er Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="privacy" current="privacyDa" navigate={navigate} />

      <p>
        Mapvoy er udviklet af <strong>Vertex Horizon Inc.</strong> (“vi”, “os”, “vores”).
        Denne privatlivspolitik forklarer, hvilke data Mapvoy indsamler, hvordan de bruges,
        og hvilke valg du har.
      </p>
      <p>
        <strong>Om versioner:</strong> Forskellige installerede versioner kan have forskellige privatlivsindstillinger og standardindstillinger for deling.
        Beskrivelserne nedenfor skelner mellem den ældre version 1.1 og versioner med privatlivsopdateringen.
        Tjek, hvilken version af appen du har installeret, og dine indstillinger for deling. En opdatering af denne meddelelse ændrer ikke,
        hvordan en ældre installeret app fungerer.
      </p>

      <div className="c-doc-summary">
        <strong>Kort fortalt:</strong> Mapvoy er en app med fokus på privatliv.
        Vi driver ikke en backend, der gemmer dit fotobibliotek eller din lokale rejsedatabase, og vi
        har ingen fjernkopier af dem. Apples tjenester
        behandler kort- og adresseforespørgsler. Vi bruger Apple og RevenueCat til køb, Firebase og
        Sentry til diagnosticering samt valgfri brugsanalyse. Disse tjenester modtager tekniske
        identifikatorer og de oplysninger, der er beskrevet nedenfor. Vi modtager ikke din Apple-konto eller dine betalingsoplysninger.
      </div>

      <h2>1. Oplysninger, vi behandler på enheden</h2>
      <p>
        Når du bruger Mapvoy, læser appen følgende data fra din enhed.{' '}
        <strong>Dit fotobibliotek og din rejsedatabase gemmes lokalt</strong>:
      </p>

      <h3>1.1 Metadata i fotobiblioteket</h3>
      <ul>
        <li><strong>Hvad:</strong> GPS-koordinater (bredde- og længdegrad), tidsstempler og kameraoplysninger, der er indlejret i dine fotos (EXIF-metadata).</li>
        <li><strong>Hvorfor:</strong> For at placere dine fotos på globussen og registrere dine rejser automatisk.</li>
        <li><strong>Lagring og forespørgsler:</strong> Fotometadata gemmes i Mapvoys lokale database. Når du anmoder om stedoplysninger eller kort, kan Apples geokodnings- og korttjenester modtage de koordinater eller det kortområde, der er nødvendigt for at besvare forespørgslen.</li>
        {/* 审校：§1.1 / §4.3 / §7「offload」与「remove」：丹麦语 iOS 把 Offload App 叫「Fjern app」（iOS 26.2 da.lproj 实测），若把 remove 译成 fjerne 会与 offload 混淆。本稿 offload 译 aflaste（首次括注 iOS-funktionen “Fjern app”，与 App 内既有译法「Aflastning af appen」一致），remove 一律译 slette appen。请确认读者不会把两者弄反。 */}
        <li><strong>Hvor længe:</strong> Indtil du sletter lokale registreringer eller sletter appen. Hvis du aflaster appen (iOS-funktionen “Fjern app”), bevares dens dokumenter og data. Sletning af appen sletter ikke originaler i Apple Fotos, eksporter, du har gemt andre steder, eller kopier i sikkerhedskopier af enheden/systemet; administrer dem separat via Apple eller den lagringsudbyder, du har valgt.</li>
        <li><strong>Billeddata:</strong> Mapvoy får adgang til fotos via Apples PhotoKit til gennemsyn, lokal analyse af motiver/kvalitet og højdepunkter. Apple Fotos kan hente iCloud-fotos, når det er nødvendigt. Begrænset adgang begrænser, hvilke fotos appen har adgang til. Vi uploader ikke dit fotobibliotek til vores servere. Du bestemmer selv over eksport eller deling, som du sætter i gang.</li>
      </ul>

      <h3>1.2 Enhedens lokalitet</h3>
      <ul>
        <li><strong>Hvad:</strong> Din aktuelle lokalitet, når du bruger lokalitetsfunktioner, f.eks. til at vise din position på kortet. Den kan være præcis, hvis du slår Præcis lokalitet til i iOS; ellers giver iOS en omtrentlig lokalitet.</li>
        <li><strong>Hvorfor:</strong> For at vise din aktuelle position på globussen.</li>
        <li><strong>Behandling:</strong> Appen bruger lokaliteten lokalt; Apples kort- og geokodningstjenester kan behandle en forespørgsel om en lokalitet eller et kortområde, når du bruger disse funktioner.</li>
        <li><strong>Tilladelse:</strong> Mapvoy anmoder kun om tilladelsen “Ved brug af appen”. Vi anmoder ikke om “Altid” eller lokalitet i baggrunden. Du kan ændre lokalitetstilladelse og præcision i iOS-indstillingerne.</li>
      </ul>

      <h3>1.3 Mikrofon og talegenkendelse (valgfrit)</h3>
      <ul>
        <li><strong>Hvad:</strong> Taleinput til søgning i rejser.</li>
        <li><strong>Hvorfor:</strong> For at omdanne dine talte forespørgsler til søgninger.</li>
        <li><strong>Behandling og versionsforskelle:</strong> Den ældre version 1.1 bruger Apples talegenkendelse uden at kræve genkendelse på enheden; Apple kan behandle din lyd på sine servere. I versioner med privatlivsopdateringen kræver talesøgning, at Apples genkendelse på enheden understøttes for det aktuelle sprog, og lyden behandles lokalt. Hvis det ikke er muligt, kan du bruge søgning med tastaturet; appen skifter ikke til genkendelse på en server. Apples privatlivsvilkår gælder for Apples taletjeneste.</li>
        <li><strong>Tilladelse:</strong> Der anmodes kun om den, hvis du trykker på mikrofonknappen.</li>
      </ul>

      <h3>1.4 AI-genereret indhold (Apple Foundation Models)</h3>
      <ul>
        <li><strong>Hvad:</strong> Hvor det er tilgængeligt, bruger Mapvoy Apples Foundation Models på enheden til at generere rejsefortællinger ud fra lokale rejseoplysninger.</li>
        <li><strong>Hvorfor:</strong> For at skrive et poetisk resumé af hver rejse.</li>
        <li><strong>Hvor det forbliver:</strong> Genereringen kører på din enhed. Mapvoy sender ikke dine prompter, fotos eller din rejsedatabase til en AI-tjeneste i skyen. Du kan vælge at dele genereret tekst eller eksporteret indhold med andre apps.</li>
        <li><strong>Tilgængelighed:</strong> Genereret tekst kræver iOS 26 eller nyere, en understøttet enhed og at Apple Intelligence er tilgængelig for dit sprog og område med modellerne klar. Ellers bruger Mapvoy lokale skabelonresuméer. Pro slår ikke Apple Intelligence til.</li>
      </ul>

      <h2>2. Oplysninger, der sendes fra enheden (begrænset)</h2>

      <h3>2.1 Diagnosticering af nedbrud og fejl (Firebase Crashlytics og Sentry)</h3>
      <ul>
        {/* 审校：§2.1 / §4.4「crash traces」译为 nedbrudsspor（崩溃时的调用栈记录），丹麦语无通行的法律用语；如审校者认为普通读者不懂，可改为「tekniske nedbrudsrapporter (stakspor)」。 */}
        <li><strong>Hvad:</strong> Nedbrudsspor, ikke-fatale fejl, app-hængninger, app- og styresystemversioner, enhedsoplysninger, installationsidentifikatorer og teknisk kontekst som den aktuelle skærm og diagnosticering af netværksforespørgsler.</li>
        <li><strong>Hvorfor:</strong> For at diagnosticere fejl og forbedre pålideligheden. Rapporter kan knyttes til en installation eller enhed.</li>
        <li><strong>Kontrol:</strong> I den ældre version 1.1 er nedbrudsrapportering slået til som standard, med forbehold for din gemte præference. I versioner med privatlivsopdateringen er nedbrudsrapportering i App Store-versionen slået fra som standard, og deling kræver dit udtrykkelige tilvalg. Du kan ændre Del nedbrudsrapporter i Indstillinger → Privatliv &amp; sikkerhed. Hvis du slår det fra, stopper fremtidig tilsvarende deling; rapporter, der allerede er modtaget, slettes ikke.</li>
        <li><strong>Adfærd efter privatlivsopdateringen:</strong> En ældre indstilling, der var slået til som standard, behandles ikke som samtykke. Firebase initialiseres med analyse og indsamling af nedbrud slået fra; det respektive udtrykkelige valg om deling og oprydningen af ventende data styrer indsamlingen. Initialisering af SDK’et er ikke et løfte om nul trafik til tjenesten. Lokale diagnoseregistreringer uploades ikke automatisk, blot fordi de findes på din enhed.</li>
        <li><strong>Billeder:</strong> Session Replay er slået fra i App Store-versionen. Mapvoy vedhæfter ikke billeder fra fotobiblioteket til disse rapporter.</li>
        <li><strong>Udbydere:</strong> <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase</a> og <a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Sentry</a>.</li>
      </ul>

      <h3>2.2 Diagnosticering af ydeevne</h3>
      <ul>
        <li><strong>Hvad:</strong> Tidsmålinger for opstart og handlinger, netværksforsinkelse, ressourceforbrug og enheds-/appoplysninger. Version 1.1 kan bruge Firebase Performance, herunder omtrentlig geografisk segmentering baseret på forbindelsens IP-adresse. I versioner med privatlivsopdateringen er automatisk indsamling og instrumentering i Firebase Performance permanent slået fra.</li>
        <li><strong>Udbydere:</strong> Version 1.1 kan bruge Firebase Performance og stikprøvebaserede ydeevnespor fra Sentry. I versioner med privatlivsopdateringen er Sentrys automatiske og app-oprettede ydeevnesporing samt Session Replay slået fra. Diagnosticering fra Apple MetricKit og lokale ydeevneregistreringer behandles på enheden; udvalgte tekniske ydeevneoversigter bruger den valgfrie analysekanal.</li>
        <li><strong>Kontrol:</strong> Brugsanalyse og deling af ydeevnedata er slået fra som standard i den ældre App Store-version 1.1 og i versioner med privatlivsopdateringen, med forbehold for udtrykkelige gemte præferencer. Du kan ændre Del brugsanalyse i Indstillinger → Privatliv &amp; sikkerhed. Hvis du slår det fra, stopper den tilsvarende fremtidige deling, og ventende apphændelser kasseres; data, som en udbyder allerede har modtaget, slettes ikke, og forespørgsler, der allerede er leveret, kaldes ikke tilbage.</li>
      </ul>

      <h3>2.3 Brugsanalyse (Firebase Analytics)</h3>
      <ul>
        <li><strong>Hvad:</strong> Interaktioner med funktioner, hændelser vedrørende introduktion og abonnement, købshændelser, appindstillinger, app-instans- og enhedsidentifikatorer samt omtrentlig lokalitet udledt af netværksforbindelsen. Disse hændelser indeholder ikke billeder fra fotobiblioteket eller de præcise GPS-felter, der bruges til at opbygge din rejsedatabase.</li>
        <li><strong>Hvorfor:</strong> For at forstå brugen af funktioner og forbedre appen. Hændelser kan knyttes til den samme appinstallation eller enhed.</li>
        <li><strong>Kontrol:</strong> Slået fra som standard i App Store-versionen; skift Del brugsanalyse i Indstillinger → Privatliv &amp; sikkerhed.</li>
      </ul>

      <h3>2.4 Køb (Apple og RevenueCat)</h3>
      <ul>
        {/* 审校：§2.4「StoreKit app account token」是 Apple 的技术名（appAccountToken），保留英文；「entitlements」全文译 adgangsrettigheder（Pro 使用权），以免与法律意义上的 rettigheder（权利）混淆。 */}
        <li><strong>Hvad:</strong> Apple behandler betalinger. RevenueCat modtager købs-/transaktionshistorik og abonnementsstatus samt et tilfældigt genereret, vedvarende appbruger-id, der også bruges som StoreKit app account token. Version 1.1 sender også abonnentattributter for build-variant, overordnet region og diagnosekohorte; versioner med privatlivsopdateringen fjerner disse Mapvoy-definerede abonnentattributter. RevenueCats og Apples SDK’er kan stadig modtage almindelige oplysninger om app, enhed, storefront/land og forbindelse, som er nødvendige for at drive deres tjenester.</li>
        <li><strong>Hvorfor:</strong> Validering af køb, gendannelse af køb, administration af abonnementer og abonnementsanalyse.</li>
        <li><strong>Kontrol:</strong> Købstjenester fungerer uafhængigt af kontakten for valgfri brugsanalyse. Vi modtager ikke din Apple-konto, dine betalingskortoplysninger eller din faktureringsadresse.</li>
      </ul>

      <p>
        I versioner før opdateringen med købssynkronisering efter behov initialiseres købstjenesterne, når
        Mapvoy starter. RevenueCat kan da modtage det vedvarende
        appbruger-id og tekniske oplysninger om appen, enheden og forbindelsen, selv om du ikke
        har købt Mapvoy Pro. I versioner med denne opdatering kontrollerer StoreKit lokale adgangsrettigheder,
        og RevenueCat initialiseres, når en verificeret transaktion registreres, eller når du udtrykkeligt gendanner
        køb. Det kan også ske ved opstart, når en uafsluttet verificeret transaktion leveres.
        Disse tjenester fungerer uafhængigt af valgfri brugsanalyse og sender ikke dit fotobibliotek
        eller din lokale rejsedatabase til RevenueCat.
      </p>

      <h3>2.5 Appkonfiguration (Firebase Remote Config)</h3>
      <p>
        Firebase Remote Config modtager oplysninger om app, styresystem, sprog, land/område og installation
        for at levere funktionsindstillinger og eksperimenter. I den ældre version 1.1
        kan der forekomme konfigurationsforespørgsler, selv når valgfri analyse er slået fra. I versioner med privatlivsopdateringen kræver
        fjernhentning og liveopdateringer af konfigurationen samtykke til brugsanalyse. Oprydningen af ventende data og det aktuelle samtykke styrer indsamlingen;
        initialiseringen i sig selv er ikke et løfte om nul trafik til SDK-tjenesten. Når brugsanalyse er slået fra eller samtykket er trukket tilbage, bruger appen lokale standardindstillinger
        for funktioner og stopper nye hentninger og liveopdateringer. Forespørgsler, der allerede er undervejs, kan stadig nå frem til udbyderen; resultater, der modtages efter tilbagetrækningen, ignoreres. Fotobibliotek og rejsedatabase indgår ikke.
      </p>

      <h3>2.6 Offentlige kortressourcer og support</h3>
      <p>
        Mapvoy henter offentlige terræn- og billedfiler fra Backblaze B2-lagring i
        USA (US East). Disse forespørgsler afslører
        din IP-adresse, den anmodede ressource og almindelige forbindelsesoplysninger for
        hostingudbyderen. Download af en kortfil uploader ikke dit fotobibliotek eller din lokale rejsedatabase.
        Hvis du sender os en e-mail, modtager vi din e-mailadresse, din besked og eventuelle vedhæftede filer, du vælger at sende;
        send kun det, der er nødvendigt for at løse din henvendelse.
      </p>
      <p>
        Vores virksomheds- og produktwebsteder hostes på GitHub Pages, som registrerer besøgendes IP-adresser
        af sikkerhedshensyn. Beskeder, der sendes til vores support-e-mail, leveres via Googles
        e-mailtjenester. Disse udbydere kan behandle tjenesteoplysninger i USA og
        andre lande, hvor de opererer; placeringen af vores kontaktperson afgør ikke
        alle behandlingssteder.
      </p>

      <h2>3. Oplysninger, vi ikke indsamler</h2>
      <p>Vi indsamler ikke:</p>
      <ul>
        <li>Dit navn, din e-mailadresse eller dit telefonnummer for at bruge appen; hvis du kontakter support via e-mail, modtager vi adressen og de oplysninger, du vælger at sende</li>
        <li>En brugerkonto (Mapvoy kræver ikke login)</li>
        <li>Dine kontakter eller data fra sociale netværk</li>
        <li>Din browserhistorik eller andre apps, du bruger</li>
        <li>Dit fotobibliotek på vores servere (fotos tilgås og behandles lokalt)</li>
        <li>Identifikatorer til sporing på tværs af apps eller websteder (IDFA)</li>
        <li>Din præcise lokalitet løbende i baggrunden</li>
      </ul>

      <h2>4. Tredjepartstjenester</h2>
      <p>
        Mapvoy bruger nedenstående tjenester. Vi er fortsat ansvarlige for de formål med og den håndtering af personoplysninger,
        som vi fastlægger, herunder anmodninger vedrørende databehandlere, der handler på vores vegne. Nogle udbydere,
        f.eks. Apple for betalinger og Apples kontotjenester, fastlægger også selv formålene med deres behandling;
        deres politikker forklarer denne behandling. At en udbyder er nævnt, overfører ikke vores ansvar
        og begrænser ikke dine rettigheder.
      </p>

      <table>
        <thead>
          <tr>
            <th>Tjeneste</th>
            <th>Formål</th>
            <th>Privatlivspolitik</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Apple App Store</strong></td>
            <td>Distribution, køb i appen</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Apple – privatliv</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Crashlytics</strong></td>
            <td>Nedbrudsrapporter (se §2.1)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase – privatliv</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Analytics</strong></td>
            <td>Brugs- og købsanalyse (se §2.3)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase – privatliv</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Performance og Remote Config</strong></td>
            <td>Diagnosticering af ydeevne og appkonfiguration (se §2.2 og §2.5)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase – privatliv</a></td>
          </tr>
          <tr>
            <td><strong>Sentry</strong></td>
            <td>Diagnosticering af nedbrud, fejl og ydeevne</td>
            <td><a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Sentry – privatliv</a></td>
          </tr>
          <tr>
            <td><strong>RevenueCat</strong></td>
            <td>Administration og analyse af køb og abonnementer</td>
            <td><a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noreferrer">RevenueCat – privatliv</a></td>
          </tr>
          <tr>
            <td><strong>Apple Kort og geokodning</strong></td>
            <td>Kort- og adresseforespørgsler</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Apple – privatliv</a></td>
          </tr>
          <tr>
            <td><strong>Backblaze B2</strong></td>
            <td>Download af offentlige terræn- og billeddata (se §2.6)</td>
            <td><a href="https://www.backblaze.com/company/policy/privacy" target="_blank" rel="noreferrer">Backblaze – privatliv</a></td>
          </tr>
          <tr>
            <td><strong>GitHub Pages</strong></td>
            <td>Webhosting og sikkerhedslogfiler (se §2.6)</td>
            <td><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noreferrer">GitHub – privatliv</a></td>
          </tr>
          <tr>
            <td><strong>Googles e-mailtjenester</strong></td>
            <td>Levering af supportkorrespondance (se §2.6)</td>
            <td><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google – privatliv</a></td>
          </tr>
          <tr>
            <td><strong>Apple MetricKit</strong></td>
            <td>Ydeevnemålinger (se §2.2)</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Apple – privatliv</a></td>
          </tr>
        </tbody>
      </table>

      <h3>4.1 Formål og retsgrundlag</h3>
      <p>
        Hvor EU-retten eller britisk databeskyttelseslovgivning finder anvendelse, gælder følgende retsgrundlag for de formål, vi
        fastlægger. En iOS-tilladelse styrer adgangen til enheden; den erstatter ikke i sig selv retsgrundlaget
        eller de separate valg om deling, der er beskrevet ovenfor.
      </p>
      {/* 审校：§4.1「under our contract with you / to perform our contract」按 GDPR 第 6 条第 1 款 b 项丹麦语官方用语译为「opfylde vores kontrakt med dig」（nødvendig af hensyn til opfyldelse af en kontrakt）；「legitimate interest」按 f 项译 legitim interesse；「legal obligations」按 c 项译 retlige forpligtelser。请确认对应关系。 */}
      <ul>
        <li><strong>Funktioner, du anmoder om:</strong> Behandling af lokale foto-/rejsedata, kort, du anmoder om, og eksport, du vælger, er nødvendig for at levere de funktioner, du beder om, for at opfylde vores kontrakt med dig.</li>
        <li><strong>Køb og gendannelse:</strong> Transaktionsidentifikatorer og oplysninger om adgangsrettigheder behandles for at opfylde vores kontrakt og levere eller gendanne Pro. Registreringer, der kræves efter gældende bogførings- eller anden lovgivning, behandles for at overholde disse retlige forpligtelser. Apple fastlægger selv retsgrundlaget for sin behandling af betalinger og konti.</li>
        <li><strong>Valgfri analyse, deling af ydeevnedata og konfigurationseksperimenter i versioner med privatlivsopdateringen:</strong> Dit samtykke. Du kan trække det tilbage i Indstillinger uden at miste lokale kernefunktioner; tilbagetrækningen påvirker ikke lovligheden af behandling, der fandt sted før tilbagetrækningen.</li>
        <li><strong>Deling af nedbrud/fejl:</strong> Versioner med privatlivsopdateringen bygger på dit udtrykkelige samtykke. Version 1.1 bruger en indstilling, der er slået til som standard med mulighed for fravalg, på grundlag af vores legitime interesse i at diagnosticere fejl og opretholde appens pålidelighed; du kan gøre indsigelse og slå den fra. Denne ældre standardindstilling beskrives ikke som samtykke.</li>
        <li><strong>Ældre konfiguration og sikkerhed:</strong> Konfiguration i version 1.1 bygger på vores legitime interesse i at levere funktionsindstillinger. Beskyttelse af appen og håndtering af misbrug bygger på vores legitime interesser, afvejet mod dine rettigheder. I versioner med privatlivsopdateringen er fjernkonfiguration og eksperimenter valgfrie og bygger på samtykke som nævnt ovenfor; vi klassificerer dem ikke som nødvendige for at bruge appen.</li>
        <li><strong>Support:</strong> Besvarelse af din henvendelse om appen eller dit abonnement er nødvendig for at hjælpe dig i henhold til vores kontrakt; anden korrespondance bygger på vores legitime interesse i at besvare spørgsmål. Vi opbevarer registreringer, hvor det er nødvendigt for at overholde retlige forpligtelser eller håndtere retskrav.</li>
      </ul>

      <h3>4.2 Behandlingssteder og garantier ved overførsel</h3>
      <p>
        Vertex Horizon Inc. er baseret i USA. Vores kontakt for privatliv og support er i
        USA; e-mailudbydere kan behandle beskeder i andre lande.
        RevenueCat, Inc. leverer vores købs- og adgangstjenester i
        USA. Dit fotobibliotek og din lokale rejsedatabase uploades ikke til os eller
        RevenueCat som led i disse tjenester.
      </p>
      <p>
        Når Sentry-diagnosticering er slået til, gemmes rapporter i USA. Sentrys
        koncernforbundne selskaber for drift og teknisk support kan også behandle relevante oplysninger i Østrig,
        Canada og Nederlandene. Functional Software, Inc., der driver virksomhed under navnet Sentry, deltager i øjeblikket
        i <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Swiss–U.S. Data Privacy Framework</a> (den schweizisk-amerikanske ramme for databeskyttelse) for omfattet behandling i USA.
        Vores databehandleraftale med Sentry indeholder standardkontraktbestemmelser tilpasset schweizisk
        ret som reserveløsning, når rammen ikke dækker en overførsel.
      </p>
      {/* 审校：§4.2「Swiss restricted transfers」是瑞士 FADP 下需额外保障的跨境传输概念，丹麦语没有对应法定术语，暂译「overførsler fra Schweiz, der kræver særlige garantier」；「standard contractual clauses」用欧盟委员会决定丹麦语版术语 standardkontraktbestemmelser。 */}
      <p>
        Omfattede overførsler fra Schweiz til{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> i USA bygger på Swiss–U.S. Data Privacy Framework.
        Overførsler fra Schweiz til Backblaze, Inc. og RevenueCat, Inc., der kræver særlige garantier, er underlagt
        Europa-Kommissionens standardkontraktbestemmelser med schweiziske tilpasninger, som er indarbejdet i
        henholdsvis{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">Backblazes tillæg om databehandling</a> og{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">RevenueCats tillæg om databehandling</a>.
        Disse ordninger betyder ikke, at alle behandlingssteder er omfattet af den amerikanske ramme,
        eller at Vertex Horizon Inc. selv er certificeret.
      </p>
      {/* 审校：§4.2 EU/EEA、英国到美国传输段为 2026-12-20 英文源新增，机翻待审。 */}
      <p>
        Hvor databeskyttelseslovgivningen i EU/EØS eller Storbritannien finder anvendelse, gælder følgende garantier
        for overførsler til modtagere i USA. Omfattede overførsler til{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> (for Firebase, Google Analytics og den e-mailtjeneste i Google Workspace, der leverer vores supportkorrespondance) og til{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Functional Software, Inc. (Sentry)</a> bygger på
        EU–U.S. Data Privacy Framework (rammen for databeskyttelse mellem EU og USA) og, for oplysninger fra
        Storbritannien, på dens britiske udvidelse (UK Extension). Deres databehandleraftaler med os indeholder
        Europa-Kommissionens standardkontraktbestemmelser, for oplysninger fra Storbritannien suppleret med det
        britiske tillæg om internationale dataoverførsler (UK International Data Transfer Addendum), som
        reserveløsning, når rammen ikke dækker en overførsel.
        Overførsler til Backblaze, Inc. ved download af offentlige kortfiler er underlagt Europa-Kommissionens
        standardkontraktbestemmelser, for oplysninger fra Storbritannien ændret ved det britiske tillæg
        (UK Addendum), i henhold til{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">Backblazes tillæg om databehandling</a>. RevenueCat, Inc. deltager ikke i rammen; overførsler fra EU/EØS til
        RevenueCat er underlagt Europa-Kommissionens standardkontraktbestemmelser, og overførsler fra
        Storbritannien er underlagt det britiske tillæg (UK Addendum) til disse bestemmelser, som er indarbejdet i{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">RevenueCats tillæg om databehandling</a>.
        Ifølge{' '}
        <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Apples privatlivspolitik</a> er Apple Distribution International Limited i Irland
        dataansvarlig for personoplysninger om personer i EØS, Storbritannien og Schweiz, og Apples
        internationale overførsler er underlagt standardkontraktbestemmelser. Disse ordninger betyder ikke, at
        Vertex Horizon Inc. selv er certificeret under Data Privacy Framework. Dit fotobibliotek, din lokale
        rejsedatabase og behandlingen med Foundation Models på enheden er ikke en del af disse overførsler.
      </p>
      <p>
        Googles tjenester involverer Google LLC i USA og kan involvere behandling i andre
        lande eller territorier. Google offentliggør tjenestespecifikke oplysninger om{' '}
        <a href="https://business.safety.google/adssubprocessors/" target="_blank" rel="noreferrer">analyseudbyderes placeringer</a>,{' '}
        <a href="https://firebase.google.com/support/privacy#data_storage_and_processing_locations" target="_blank" rel="noreferrer">Firebases globale behandlingssteder</a> og{' '}
        <a href="https://firebase.google.com/terms/subprocessors" target="_blank" rel="noreferrer">supportudbydere</a> samt{' '}
        <a href="https://workspace.google.com/terms/subprocessors/" target="_blank" rel="noreferrer">Workspaces behandlings- og supportlande</a>.
        Disse beskriver mulige tjenestesteder; dine data behandles ikke nødvendigvis alle
        de nævnte steder. Analyseudbyderes virksomhedsadresser er ikke faste steder for datalagring.
        De øvrige ressource- og webstedsudbydere, der er beskrevet i denne politik, kan også behandle forbindelsesoplysninger
        uden for dit land.
        Du kan kontakte os for at få oplyst de tjenestespecifikke behandlingssteder og garantier, der er relevante for
        dine oplysninger, og anmode om en kopi af gældende garantier, hvor de findes, med forbehold for
        nødvendige overstregninger, der beskytter andre personers oplysninger og fortrolige vilkår.
      </p>

      <h3>4.3 Opbevaring</h3>
      <ul>
        <li><strong>Lokalt indhold:</strong> Gemmes, indtil du sletter de relevante lokale data eller sletter appen, med forbehold for separate eksporter, sikkerhedskopier af enheden og aflastning som beskrevet i §1.1. Cachelagrede billeder kan blive fjernet tidligere.</li>
        <li><strong>Diagnosticering og analyse:</strong> Opbevaringen afhænger af de anvendte udbyderindstillinger og den tid, der er nødvendig for at undersøge fejl eller evaluere brugen af den relevante funktion. Vi sletter eller anonymiserer registreringer, når de ikke længere er nødvendige til disse formål, medmindre en retlig forpligtelse eller et verserende krav kræver opbevaring. At slå deling fra stopper fremtidig tilsvarende deling; det er ikke en anmodning om sletning af tidligere registreringer.</li>
        <li><strong>Indstillinger i Google Analytics:</strong> Som verificeret den 1. oktober 2026 er opbevaringen af bruger- og hændelsesdata sat til 14 måneder. Timeren for brugerdata nulstilles ved ny aktivitet, så data knyttet til en aktiv brugeridentifikator kan blive opbevaret længere. Denne indstilling begrænser ikke de fleste standardrapporter med samlede data eller uafhængige kopier i andre tjenester. <a href="https://support.google.com/analytics/answer/7667196?hl=en" target="_blank" rel="noreferrer">Google forklarer disse begrænsninger</a>. En ændring af en præference for deling sletter ikke i sig selv disse tidligere registreringer.</li>
        <li><strong>Købsregistreringer:</strong> Opbevares, så længe det er nødvendigt for at levere og gendanne adgangsrettigheder og håndtere refusioner eller tvister, og i en eventuel gældende lovpligtig opbevaringsperiode. Apples egen opbevaring af betalingsregistreringer fastlægges af Apple.</li>
        <li><strong>Support:</strong> Opbevares, mens din henvendelse løses, og under eventuel nødvendig opfølgning, og slettes derefter, når den ikke længere er nødvendig, bortset fra registreringer, der kræves på grund af retlige forpligtelser eller krav.</li>
      </ul>
      <p>
        Vi lover ikke én samlet opbevaringsperiode for alle udbyderes systemer. Kontakt os for at få de
        aktuelle indstillinger eller for at anmode om sletning af registreringer, der vedrører dig. Kopier i udbyderes
        backupsystemer kan forblive, indtil disse systemers normale sletningscyklusser er gennemført; retlige undtagelser
        fra sletning forklares, når de gælder for din anmodning.
      </p>

      <OptionalTransferDetails language="da" />

      <h2>5. Køb i appen (Mapvoy Pro)</h2>
      <p>
        Mapvoy tilbyder abonnementsprodukter (“Mapvoy Pro”). Abonnementstransaktioner håndteres af Apple.
        RevenueCat behandler den transaktionshistorik, den abonnementsstatus og de appidentifikatorer, der er beskrevet i §2.4.
        Vi ser ikke din Apple-konto, din betalingsmetode eller din faktureringsadresse.
      </p>
      <p>Sådan administrerer eller opsiger du dit abonnement:</p>
      <ol>
        <li>Åbn appen Indstillinger på din iPhone</li>
        <li>Tryk på dit navn øverst</li>
        <li>Tryk på <strong>Abonnementer</strong></li>
        <li>Vælg Mapvoy</li>
      </ol>
      {/* 审校：§5 / 条款全文「mandatory consumer rights」译为 ufravigelige forbrugerrettigheder（不能以合同排除的权利）；「cancel a subscription」按 App 术语表译 opsige。 */}
      <p>
        Apples refusionsproces gælder uden at begrænse ufravigelige forbrugerrettigheder.
        Se <a href="https://support.apple.com/da-dk/HT202039" target="_blank" rel="noreferrer">Apple-abonnementer</a>.
      </p>

      <h2>6. Børns privatliv</h2>
      <p>
        Mapvoy er ikke rettet mod børn under 13 år. Hvis du mener, at et barn har givet os personoplysninger,
        så kontakt os, så vi kan undersøge og behandle henvendelsen.
      </p>
      <p>
        Lokale regler kan fastsætte en højere alder for selvstændigt at give samtykke til valgfri datadeling.
        I versioner med den regionale bekræftelse af deling bliver du, når du slår brugsanalyse eller
        nedbrudsrapporter til, bedt om at bekræfte, at du selv kan give samtykke efter de regler, der gælder,
        hvor du bor. Hvis du ikke kan bekræfte det, så lad denne deling være slået fra; lokale kernefunktioner forbliver tilgængelige.
        Erklæringen registrerer kun meddelelsens version og tidspunkt på din enhed. Den indsamler ikke
        din fødselsdag eller dit land, sendes ikke til en analysetjeneste og er ikke verificeret bevis for alder
        eller forældres tilladelse. En ældre gemt præference for deling behandles ikke som en ny erklæring.
      </p>
      {/* 审校：§6 英文源写丹麦的自行同意年龄为 15 岁；而丹麦《数据保护法》（databeskyttelsesloven §6 stk. 2）把 GDPR 第 8 条信息社会服务的同意年龄定为 13 岁（仓库 da-native-review.md 也按 13 岁记录）。本稿照英文译为 15 år，未改；请法务确认英文源是否有误（若是，应先改英文源再重译各语言）。 */}
      <p>
        For denne valgfrie deling er alderen for selv at give samtykke 13 år i Sverige, Finland og Portugal,
        14 år i Østrig og Italien, 15 år i Danmark og Tjekkiet og 16 år i Tyskland og Nederlandene. Under denne alder skal du lade valgfri deling være slået fra.
        Disse aldersgrænser hæver ikke alderen for at bruge Mapvoys lokale funktioner. Du kan altid
        slå deling fra; aldersgrænserne forhindrer dig ikke i at kontakte os for at trække samtykke tilbage
        eller spørge om dine rettigheder vedrørende privatliv.
      </p>

      <h2>7. Dine rettigheder</h2>
      <p>
        Du kan administrere lokale appdata og præferencer for deling på din enhed. Har du spørgsmål eller anmodninger
        om oplysninger, vi behandler, eller som udbydere behandler for os, så kontakt os på adressen nedenfor.
        Afhængigt af gældende lovgivning kan du anmode om indsigt, berigtigelse, sletning, begrænsning af behandling eller
        dataportabilitet, gøre indsigelse mod behandling baseret på legitim interesse og trække samtykke tilbage, uden at det påvirker
        lovligheden af tidligere behandling. Disse rettigheder har retlige begrænsninger, som vi forklarer,
        hvis de gælder. Vi træffer ikke afgørelser om dig, der har retsvirkning eller på tilsvarende måde betydeligt påvirker dig,
        udelukkende baseret på automatisk behandling.
      </p>
      <ul>
        <li><strong>Lokale data:</strong> Dine gemte rejser er tilgængelige i Mapvoy. Vi har ingen fjernkopi af dit fotobibliotek eller din rejsedatabase og kan ikke slette disse lokale registreringer fra en server. Administrer dem på din enhed med funktionerne nedenfor.</li>
        {/* 审校：§7「Settings → Data Controls」在丹麦语 App 界面里叫「Indstillinger → Data」（claude/l10n-da-75bd83 的 settings.data.navigation_title），本稿按界面写 Data；英文名 Data Controls 与之字面不同，请确认读者能找到。 */}
        <li><strong>Sletning:</strong> Brug Indstillinger → Data til lokale funktioner, eller slet appen. Aflastning bevarer data. Ingen af delene sletter fotos, eksterne eksporter/sikkerhedskopier, Apple-abonnementer, købsregistreringer eller diagnosticering, som udbydere allerede har modtaget. Anmodninger til os vedrører kun registreringer, vi faktisk har, eller som udbydere behandler for os, f.eks. supportkorrespondance, købsregistreringer eller diagnosticering. Vi behandler dem i overensstemmelse med gældende rettigheder og opbevaringspligter; vi forklarer, hvis der ikke findes en matchende registrering, eller hvis et retligt opbevaringskrav gælder. Anmodninger om Apple-konto/betaling kan også rettes til Apple.</li>
        <li><strong>Eksport:</strong> Indstillinger → Data → Eksporter data giver udvalgte data i JSON, CSV eller GPX. Disse filer er ikke en fuldstændig sikkerhedskopi, der kan gendannes, og indeholder ikke originale fotofiler eller alle redigeringer/indstillinger. I versioner med privatlivsopdateringen bevarer den separate funktion Sikkerhedskopi &amp; gendannelse sine understøttede personlige registreringer; den kopierer ikke originale filer fra Fotos eller alle præferencer.</li>
        <li><strong>Kontrol med deling:</strong> Indstillinger → Privatliv &amp; sikkerhed → Del brugsanalyse / Del nedbrudsrapporter. Når du slår dem fra, stopper den tilsvarende deling; tidligere modtagne rapporter slettes ikke.</li>
      </ul>
      <p>
        For anmodninger om rettigheder efter EU-retten eller britisk ret svarer vi uden unødig forsinkelse og normalt inden for én kalendermåned.
        Hvor loven tillader en forlængelse på grund af kompleksitet eller flere anmodninger, kan vi forlænge
        med op til yderligere to måneder og forklarer årsagen inden for den første måned. Vi kan bede
        om forholdsmæssige oplysninger for at bekræfte din identitet eller identificere de relevante
        installationsregistreringer. Send ikke dit fotobibliotek eller din fulde lokalitetshistorik pr. e-mail blot for at fremsætte en anmodning.
      </p>
      {/* 审校：§7 加拿大段「review process」（对拒绝决定的复核途径）丹麦语无对应制度名，译为 den tilgængelige klageadgang；请确认不会被理解为丹麦行政法上的特定申诉程序。 */}
      <p>
        For canadiske anmodninger om indsigt og berigtigelse svarer vi inden for den frist, som
        gældende føderal eller provinsiel lovgivning kræver, normalt 30 dage. For anmodninger om indsigt og berigtigelse
        i Québec svarer vi skriftligt inden for 30 dage. Vi begrunder ethvert afslag og oplyser om den tilgængelige
        klageadgang. En forlængelse gælder kun, hvor den relevante lov tillader det, og vi giver
        den krævede meddelelse. Du kan kontakte os på engelsk eller fransk.
      </p>
      {/* 审校：§7 / §10「privacy officer」译为 privatlivsansvarlig，刻意不用 GDPR 第 37 条的 databeskyttelsesrådgiver（DPO），以免暗示已依法指定 DPO；请确认。 */}
      <p>
        For at indgive en klage vedrørende privatliv, herunder fra Québec, kan du sende en e-mail til vores privatlivsansvarlige på
        adressen nedenfor og beskrive, hvad din bekymring drejer sig om. Vi undersøger sagen på passende vis, holder dig orienteret
        om forløbet og meddeler resultatet uden unødig forsinkelse. For klager over databeskyttelse i Storbritannien
        bekræfter vi modtagelsen inden for 30 dage. Der kræves ingen særlig formular eller betalt tjeneste.
      </p>
      {/* 审校：§7「seek a judicial remedy」按 GDPR 第 79 条丹麦语版译为「søge et retsmiddel ved domstolene」；「data-protection authority」译 databeskyttelsesmyndighed（丹麦为 Datatilsynet，但英文源未点名，本稿不新增）。 */}
      <p>
        Du kan klage til din lokale databeskyttelsesmyndighed eller søge et retsmiddel ved domstolene. I Storbritannien
        kan du kontakte <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">Information Commissioner’s Office</a>;
        i Irland kan du kontakte <a href="https://www.dataprotection.ie/en/individuals/exercising-your-rights/complaints-handling-investigations-and-enforcement-individuals" target="_blank" rel="noreferrer">Data Protection Commission</a>.
        Du kan også kontakte <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer">CNIL (Frankrig)</a>,{' '}
        <a href="https://cnpd.public.lu/en/particuliers/faire-valoir/formulaire-plainte.html" target="_blank" rel="noreferrer">CNPD (Luxembourg)</a>,{' '}
        <a href="https://idpc.org.mt/for-individuals/" target="_blank" rel="noreferrer">IDPC (Malta)</a>,{' '}
        <a href="https://www.edoeb.admin.ch/en" target="_blank" rel="noreferrer">FDPIC (Schweiz)</a> eller den kompetente canadiske føderale eller provinsielle myndighed.
        Du behøver ikke at give afkald på disse rettigheder for først at kontakte os.
      </p>
      <p>
        Ved spørgsmål: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <p>
        For anmodninger om indsigt eller berigtigelse efter New Zealands Privacy Act træffer og meddeler vi
        vores afgørelse, så snart det med rimelighed er muligt og inden for 20 arbejdsdage, medmindre en lovlig
        forlængelse gælder. Hvis vi forlænger fristen, giver vi dig besked inden for de 20 arbejdsdage,
        forklarer årsagen og den nye tidsramme og fortæller dig, hvordan du kan klage til{' '}
        <a href="https://www.privacy.org.nz/your-rights/making-a-complaint/" target="_blank" rel="noreferrer">New Zealands Privacy Commissioner</a>.
      </p>
      <h2>8. Datasikkerhed</h2>
      <ul>
        <li>Dine fotos, lokaliteter og rejsedata gemmes på din enhed, beskyttet af sandkasseisoleringen i iOS.</li>
        <li>Al netværkstrafik, som Mapvoy foretager, bruger HTTPS/TLS.</li>
        <li>Vi begrænser deling uden for enheden til de formål, der er beskrevet ovenfor. Ingen metode til lagring eller overførsel er uden risiko. Hold din enhed, dine sikkerhedskopier og eksporterede lokalitetsregistreringer sikre, og tjek modtageren, før du deler.</li>
      </ul>

      <h2>9. Ændringer af denne politik</h2>
      <p>
        Vi kan opdatere denne privatlivspolitik. Datoen “Sidst opdateret” øverst viser den seneste ændring.
        Væsentlige ændringer meddeles via en meddelelse i appen.
      </p>

      <h2>10. Kontakt</h2>
      <p>
        Vores privatlivsansvarlige håndterer spørgsmål og anmodninger om databeskyttelse, herunder fra
        Singapore. Du kan kontakte vedkommende på <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      {/* 审校：§10「Controller」译为 GDPR 第 4 条第 7 项的 Dataansvarlig；「Incorporated … Delaware file number」译为 registreret … registreringsnummer，英文职衔 President and Chief Executive Officer 保留并括注 administrerende direktør。 */}
      <p>
        <strong>E-mail:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Dataansvarlig:</strong> Vertex Horizon Inc.<br />
        <strong>Postadresse:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Telefon (virksomhed):</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        Registreret i Delaware, USA, den 17. februar 2026. Registreringsmyndighed:
        Delaware Secretary of State, Division of Corporations. Registreringsnummer i Delaware (file number): 10514361.
        Repræsenteret ved Guikai Huang, President and Chief Executive Officer (administrerende direktør).
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/terms/da')} navigate={navigate}>Brugsvilkår</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Support</NavLink>
        </span>
      </div>
    </article>
  )
}
