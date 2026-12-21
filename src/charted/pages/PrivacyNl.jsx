import OptionalTransferDetails from './OptionalTransferDetails.jsx'
import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：荷兰语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）；2026-12-20 按英文源修订同步：§4.2 EU/EEA、英国传输依据，条款版本号与菜单路径，Apple Account。
 *
 * 发布条件：懂荷兰 / 比利时隐私法的审校者审校通过，删除页面顶部的 LegalDraftNotice，
 * 并把 routeMetadata.js 里本页的 draft 改为 false，之后才算发布。英文版是事实与义务的权威来源；
 * 本译本与英文版冲突时以英文版为准，事实变化先改英文源再重译。
 *
 * 译法约定：面向荷兰与比利时荷语区，用两地通用的标准荷兰语，正式语体 u；
 * AVG（GDPR 荷兰语官方版）术语：verwerkingsverantwoordelijke、verwerker、gerechtvaardigd belang、
 * toestemming、betrokkene、wettelijke verplichting、uitvoering van een overeenkomst。
 * iOS 权限（permission）译 machtiging，避免与 AVG 的 toestemming（consent）混淆。
 * App 菜单名取 App 荷兰语界面（Localizable.xcstrings nl），iOS 系统路径取荷兰语 iOS 官方叫法。
 */
export default function PrivacyNl({ navigate }) {
  return (
    <article className="c-doc" lang="nl">
      <header>
        <h1>Privacybeleid</h1>
        <div className="c-doc-meta">
          <span><strong>Laatst bijgewerkt:</strong> 20 december 2026</span>
          <span><strong>Ingangsdatum:</strong> 1 oktober 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/privacy">Machinaal vertaald concept in afwachting van juridische controle, nog niet van kracht; momenteel geldt de Engelse versie.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Naam van de app:</strong> Mapvoy. De aanbieder is Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="privacy" current="privacyNl" navigate={navigate} />

      <p>
        Mapvoy wordt ontwikkeld door <strong>Vertex Horizon Inc.</strong> (‘wij’, ‘ons’, ‘onze’).
        Dit privacybeleid legt uit welke gegevens Mapvoy verzamelt, hoe die worden gebruikt
        en welke keuzes u hebt.
      </p>
      <p>
        <strong>Versie-opmerking:</strong> Verschillende geïnstalleerde versies kunnen verschillende privacyopties en standaardinstellingen voor delen hebben.
        De toelichtingen hieronder maken onderscheid tussen de oudere versie 1.1 en versies met de privacy-update.
        Controleer de versie van uw geïnstalleerde app en uw instellingen voor delen. Het bijwerken van deze kennisgeving verandert niets aan de
        werking van een oudere geïnstalleerde app.
      </p>

      <div className="c-doc-summary">
        <strong>In het kort:</strong> Mapvoy is een app waarin privacy voorop staat.
        Wij hebben geen backend die uw fotobibliotheek of lokale reisdatabase opslaat, en wij bewaren
        daarvan geen kopieën op afstand. Diensten van Apple
        verwerken kaart- en adresverzoeken. Wij gebruiken Apple en RevenueCat voor aankopen, Firebase en
        Sentry voor diagnostiek, en optionele gebruiksanalyse. Deze diensten ontvangen technische
        identificatoren en de hieronder beschreven informatie. Wij ontvangen uw Apple Account of betaalgegevens niet.
      </div>

      <h2>1. Gegevens die wij op uw apparaat verwerken</h2>
      <p>
        Wanneer u Mapvoy gebruikt, leest de app de volgende gegevens van uw apparaat.{' '}
        <strong>Uw fotobibliotheek en reisdatabase worden lokaal opgeslagen</strong>:
      </p>

      <h3>1.1 Metadata van de fotobibliotheek</h3>
      <ul>
        <li><strong>Wat:</strong> GPS-coördinaten (breedte- en lengtegraad), tijdstempels en camera-informatie die in uw foto’s zijn opgenomen (EXIF-metadata).</li>
        <li><strong>Waarom:</strong> Om uw foto’s op de wereldbol weer te geven en uw reizen automatisch te herkennen.</li>
        <li><strong>Opslag en verzoeken:</strong> Fotometadata worden opgeslagen in de lokale database van Mapvoy. Wanneer u plaatsgegevens of kaarten opvraagt, kunnen de geocoderings- en kaartdiensten van Apple de coördinaten of het kaartgebied ontvangen die nodig zijn om het verzoek te beantwoorden.</li>
        <li><strong>Hoe lang:</strong> Totdat u lokale registraties verwijdert of de app verwijdert. Als u de app opruimt (‘offloaden’), blijven de documenten en gegevens ervan behouden. Het verwijderen van de app wist geen originelen in Apple Foto’s, geen exports die u elders hebt opgeslagen en geen kopieën in apparaat- of systeemback-ups; beheer die afzonderlijk via Apple of de opslagaanbieder die u hebt gekozen.</li>
        <li><strong>Beeldgegevens:</strong> Mapvoy opent foto’s via PhotoKit van Apple om te bladeren, voor lokale scène- en kwaliteitsanalyse en voor hoogtepunten. Apple Foto’s kan iCloud-foto’s downloaden wanneer dat nodig is. Met ‘Beperkte toegang’ beperkt u welke foto’s voor de app beschikbaar zijn. Wij uploaden uw fotobibliotheek niet naar onze servers. U bepaalt zelf welke exports of deelacties u start.</li>
      </ul>

      <h3>1.2 Locatie van het apparaat</h3>
      <ul>
        <li><strong>Wat:</strong> Uw huidige locatie wanneer u locatiefuncties gebruikt, zoals het tonen van uw positie op de kaart. Deze kan exact zijn als u ‘Exacte locatie’ in iOS inschakelt; anders geeft iOS een locatie bij benadering.</li>
        <li><strong>Waarom:</strong> Om uw huidige positie op de wereldbol weer te geven.</li>
        <li><strong>Verwerking:</strong> De app gebruikt de locatie lokaal; de kaart- en geocoderingsdiensten van Apple kunnen een verzoek met een locatie of kaartgebied verwerken wanneer u die functies gebruikt.</li>
        {/* 审校：§1.2 / §1.3 的 “Permission” 指 iOS 系统权限，译为 machtiging（不用 toestemming），避免与 §4.1 AVG 意义上的 toestemming（consent，第 6(1)(a) 条）混淆；§4.1 原文本身也强调 iOS 权限不等于法律依据。请确认此区分是否合适。 */}
        <li><strong>Machtiging:</strong> Mapvoy vraagt alleen de machtiging ‘Bij gebruik van app’. Wij vragen niet om ‘Altijd’ of om locatie op de achtergrond. U kunt de locatiemachtiging en de nauwkeurigheid wijzigen in de iOS-instellingen.</li>
      </ul>

      <h3>1.3 Microfoon en spraakherkenning (optioneel)</h3>
      <ul>
        <li><strong>Wat:</strong> Spraakinvoer om reizen te zoeken.</li>
        <li><strong>Waarom:</strong> Om uw gesproken zoekvragen om te zetten in een zoekopdracht.</li>
        <li><strong>Verwerking en versiegrens:</strong> De oudere versie 1.1 gebruikt de spraakherkenning van Apple zonder herkenning op het apparaat te vereisen; Apple kan uw audio op zijn servers verwerken. In versies met de privacy-update vereist zoeken met spraak dat Apple spraakherkenning op het apparaat ondersteunt voor de huidige taal, en wordt de audio lokaal verwerkt. Als dat niet beschikbaar is, zoekt u met het toetsenbord; de app valt niet terug op herkenning via een server. Op de spraakdienst van Apple zijn de privacyvoorwaarden van Apple van toepassing.</li>
        <li><strong>Machtiging:</strong> Wordt alleen gevraagd als u op de microfoonknop tikt.</li>
      </ul>

      <h3>1.4 Door AI gegenereerde inhoud (Apple Foundation Models)</h3>
      <ul>
        <li><strong>Wat:</strong> Waar beschikbaar gebruikt Mapvoy de Foundation Models van Apple op het apparaat om reisverhalen te genereren op basis van lokale reisinformatie.</li>
        <li><strong>Waarom:</strong> Om van elke reis een poëtische samenvatting te schrijven.</li>
        <li><strong>Waar het blijft:</strong> Deze generatie vindt plaats op uw apparaat. Mapvoy stuurt uw prompts, foto’s of reisdatabase niet naar een AI-clouddienst. U kunt ervoor kiezen gegenereerde tekst of geëxporteerde inhoud met andere apps te delen.</li>
        <li><strong>Beschikbaarheid:</strong> Gegenereerde tekst vereist iOS 26 of nieuwer, een ondersteund apparaat en Apple Intelligence die beschikbaar is voor uw taal en regio, met gebruiksklare modellen. Anders gebruikt Mapvoy lokale samenvattingen op basis van sjablonen. Pro schakelt Apple Intelligence niet in.</li>
      </ul>

      <h2>2. Gegevens die uw apparaat verlaten (beperkt)</h2>

      <h3>2.1 Crash- en foutdiagnostiek (Firebase Crashlytics en Sentry)</h3>
      <ul>
        <li><strong>Wat:</strong> Crashtraces, niet-fatale fouten, vastlopers van de app, versies van de app en het besturingssysteem, apparaatinformatie, installatie-identificatoren en technische context, zoals het huidige scherm en diagnostiek van netwerkverzoeken.</li>
        <li><strong>Waarom:</strong> Om storingen te analyseren en de betrouwbaarheid te verbeteren. Rapporten kunnen aan een installatie of apparaat worden gekoppeld.</li>
        <li><strong>Beheer:</strong> In de oudere versie 1.1 staan crashrapporten standaard aan, afhankelijk van uw opgeslagen voorkeur. In versies met de privacy-update staan crashrapporten in de App Store-versie standaard uit en is voor delen uw uitdrukkelijke aanmelding (opt-in) nodig. U kunt ‘Deel crashrapporten’ wijzigen via Instellingen → Privacy en beveiliging. Uitschakelen stopt het overeenkomstige delen in de toekomst; het verwijdert geen rapporten die al zijn ontvangen.</li>
        <li><strong>Werking na de privacy-update:</strong> Een oudere instelling die standaard aan stond, wordt niet als toestemming behandeld. Firebase wordt geïnitialiseerd met analyse en crashverzameling uitgeschakeld; de verzameling wordt bepaald door de betreffende uitdrukkelijke keuze voor delen en het opschonen van wachtende gegevens. Initialisatie van de SDK is geen belofte dat er helemaal geen dienstverkeer plaatsvindt. Lokale diagnostische registraties worden niet automatisch geüpload alleen omdat ze op uw apparaat staan.</li>
        <li><strong>Afbeeldingen:</strong> Session Replay is uitgeschakeld in de App Store-versie. Mapvoy voegt geen afbeeldingen uit de fotobibliotheek aan deze rapporten toe.</li>
        <li><strong>Aanbieders:</strong> <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase</a> en <a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Sentry</a>.</li>
      </ul>

      <h3>2.2 Prestatiediagnostiek</h3>
      <ul>
        <li><strong>Wat:</strong> Start- en bewerkingstijden, netwerklatentie, gebruik van systeembronnen en apparaat- en app-informatie. Versie 1.1 kan Firebase Performance gebruiken, inclusief een geografische indeling bij benadering op basis van het IP-adres van de verbinding. In versies met de privacy-update zijn de automatische verzameling en instrumentatie van Firebase Performance permanent uitgeschakeld.</li>
        <li><strong>Aanbieders:</strong> Versie 1.1 kan Firebase Performance en steekproefsgewijze prestatietraces van Sentry gebruiken. In versies met de privacy-update zijn de automatische en door de app aangemaakte prestatietracering van Sentry en Session Replay uitgeschakeld. Diagnostiek van Apple MetricKit en lokale prestatieregistraties worden op het apparaat verwerkt; geselecteerde technische prestatiesamenvattingen gebruiken het optionele analysekanaal.</li>
        <li><strong>Beheer:</strong> Gebruiksanalyse en het delen van prestatiegegevens staan standaard uit in de oudere App Store-versie 1.1 en in versies met de privacy-update, behoudens uitdrukkelijk opgeslagen voorkeuren. U kunt ‘Deel gebruiksanalyse’ wijzigen via Instellingen → Privacy en beveiliging. Uitschakelen stopt het overeenkomstige delen in de toekomst en verwijdert wachtende app-gebeurtenissen; het verwijdert geen gegevens die een aanbieder al heeft ontvangen en haalt al afgeleverde verzoeken niet terug.</li>
      </ul>

      <h3>2.3 Gebruiksanalyse (Firebase Analytics)</h3>
      <ul>
        <li><strong>Wat:</strong> Interacties met functies, onboarding- en abonnementsgebeurtenissen, aankoopgebeurtenissen, app-voorkeuren, identificatoren van de app-instantie en het apparaat, en een locatie bij benadering die is afgeleid van de netwerkverbinding. Deze gebeurtenissen bevatten geen afbeeldingen uit de fotobibliotheek en niet de exacte GPS-velden waarmee uw reisdatabase wordt opgebouwd.</li>
        <li><strong>Waarom:</strong> Om inzicht te krijgen in het gebruik van functies en de app te verbeteren. Gebeurtenissen kunnen aan dezelfde app-installatie of hetzelfde apparaat worden gekoppeld.</li>
        <li><strong>Beheer:</strong> Standaard uit in de App Store-versie; wijzig ‘Deel gebruiksanalyse’ via Instellingen → Privacy en beveiliging.</li>
      </ul>

      <h3>2.4 Aankopen (Apple en RevenueCat)</h3>
      <ul>
        <li><strong>Wat:</strong> Apple verwerkt betalingen. RevenueCat ontvangt de aankoop- en transactiegeschiedenis en de abonnementsstatus, en een willekeurig gegenereerde, blijvende app-gebruikers-ID die ook als StoreKit-app-accounttoken wordt gebruikt. Versie 1.1 stuurt daarnaast abonnee-attributen voor buildvariant, globale regio en diagnostisch cohort; versies met de privacy-update verwijderen deze door Mapvoy gedefinieerde abonnee-attributen. De SDK’s van RevenueCat en Apple kunnen nog steeds gangbare informatie over de app, het apparaat, de storefront/het land en de verbinding ontvangen die nodig is om hun diensten te laten werken.</li>
        <li><strong>Waarom:</strong> Validatie van aankopen, herstel van aankopen, abonnementsbeheer en abonnementsanalyse.</li>
        <li><strong>Beheer:</strong> Aankoopdiensten werken los van de optionele schakelaar voor gebruiksanalyse. Wij ontvangen uw Apple Account, betaalkaartgegevens of factuuradres niet.</li>
      </ul>

      <p>
        In versies van vóór de update voor aankoopsynchronisatie op aanvraag worden aankoopdiensten
        geïnitialiseerd wanneer Mapvoy start. RevenueCat kan dan de blijvende
        app-gebruikers-ID en technische informatie over de app, het apparaat en de verbinding ontvangen, ook als u
        Mapvoy Pro niet hebt gekocht. In versies met die update controleert StoreKit lokale rechten,
        en wordt RevenueCat geïnitialiseerd wanneer een geverifieerde transactie wordt vastgelegd of wanneer u uitdrukkelijk
        aankopen herstelt. Dit kan ook bij het starten gebeuren wanneer een nog niet afgeronde geverifieerde transactie wordt afgeleverd.
        Deze diensten werken los van de optionele gebruiksanalyse en sturen uw fotobibliotheek
        of lokale reisdatabase niet naar RevenueCat.
      </p>

      <h3>2.5 App-configuratie (Firebase Remote Config)</h3>
      <p>
        Firebase Remote Config ontvangt informatie over de app, het besturingssysteem, de taal, het land of de regio en de installatie
        om functie-instellingen en experimenten te leveren. In de oudere versie 1.1
        kunnen configuratieverzoeken plaatsvinden, ook als optionele analyse is uitgeschakeld. In versies met de privacy-update vereisen
        het ophalen op afstand en live configuratie-updates toestemming voor gebruiksanalyse. Het opschonen van wachtende gegevens en de actuele toestemming bepalen de verzameling;
        initialisatie zelf is geen belofte dat er helemaal geen SDK-dienstverkeer plaatsvindt. Als gebruiksanalyse is uitgeschakeld of de toestemming is ingetrokken, gebruikt de app lokale of standaard
        functie-instellingen en stopt zij nieuwe ophaalacties en live updates. Verzoeken die al onderweg zijn, kunnen de aanbieder nog bereiken; resultaten die na de intrekking binnenkomen, worden genegeerd. De fotobibliotheek en de reisdatabase worden niet meegestuurd.
      </p>

      <h3>2.6 Openbare kaartbronnen en ondersteuning</h3>
      <p>
        Mapvoy downloadt openbare terrein- en beeldbestanden van Backblaze B2-opslag in de
        Verenigde Staten (US East). Bij deze verzoeken worden
        uw IP-adres, de opgevraagde bron en gangbare verbindingsinformatie zichtbaar voor de hostingaanbieder.
        Het downloaden van een kaartbestand uploadt uw fotobibliotheek of lokale reisdatabase niet.
        Als u ons e-mailt, ontvangen wij uw e-mailadres, uw bericht en eventuele bijlagen die u meestuurt;
        stuur alleen wat nodig is om uw verzoek af te handelen.
      </p>
      <p>
        Onze bedrijfs- en productwebsites worden gehost op GitHub Pages, dat de IP-adressen van bezoekers
        registreert voor beveiliging. Berichten aan ons e-mailadres voor ondersteuning worden afgeleverd via de
        e-maildiensten van Google. Deze aanbieders kunnen dienstgegevens verwerken in de Verenigde Staten en
        andere landen waar zij actief zijn; de locatie van onze contactpersoon bepaalt niet
        elke verwerkingslocatie.
      </p>

      <h2>3. Gegevens die wij niet verzamelen</h2>
      <p>Wij verzamelen niet:</p>
      <ul>
        <li>Uw naam, e-mailadres of telefoonnummer voor het gebruik van de app; als u per e-mail contact opneemt met de ondersteuning, ontvangen wij het adres en de informatie die u zelf meestuurt</li>
        <li>Een gebruikersaccount (Mapvoy vereist geen aanmelding)</li>
        <li>Uw contacten of gegevens van sociale netwerken</li>
        <li>Uw browsegeschiedenis of andere apps die u gebruikt</li>
        <li>Uw fotobibliotheek op onze servers (foto’s worden lokaal geopend en verwerkt)</li>
        <li>Identificatoren voor tracking over apps of websites heen (IDFA)</li>
        <li>Uw exacte locatie, doorlopend op de achtergrond</li>
      </ul>

      <h2>4. Diensten van derden</h2>
      <p>
        Mapvoy gebruikt de onderstaande diensten. Wij blijven verantwoordelijk voor de doeleinden van en de omgang met persoonsgegevens
        die wij bepalen, inclusief verzoeken die betrekking hebben op verwerkers die namens ons optreden. Sommige aanbieders, zoals
        Apple voor betalingen en zijn accountdiensten, bepalen ook hun eigen verwerkingsdoeleinden;
        hun beleid licht die verwerking toe. Het vermelden van een aanbieder draagt onze verantwoordelijkheden niet over
        en beperkt uw rechten niet.
      </p>

      <table>
        <thead>
          <tr>
            <th>Dienst</th>
            <th>Doel</th>
            <th>Privacybeleid</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Apple App Store</strong></td>
            <td>Distributie, in-app-aankopen</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Privacy bij Apple</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Crashlytics</strong></td>
            <td>Crashrapporten (zie §2.1)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Privacy bij Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Analytics</strong></td>
            <td>Gebruiks- en aankoopanalyse (zie §2.3)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Privacy bij Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Performance en Remote Config</strong></td>
            <td>Prestatiediagnostiek en app-configuratie (zie §2.2 en §2.5)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Privacy bij Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Sentry</strong></td>
            <td>Crash-, fout- en prestatiediagnostiek</td>
            <td><a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Privacy bij Sentry</a></td>
          </tr>
          <tr>
            <td><strong>RevenueCat</strong></td>
            <td>Beheer en analyse van aankopen en abonnementen</td>
            <td><a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noreferrer">Privacy bij RevenueCat</a></td>
          </tr>
          <tr>
            <td><strong>Apple Kaarten en geocodering</strong></td>
            <td>Kaart- en adresverzoeken</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Privacy bij Apple</a></td>
          </tr>
          <tr>
            <td><strong>Backblaze B2</strong></td>
            <td>Downloads van openbare terrein- en beeldbestanden (zie §2.6)</td>
            <td><a href="https://www.backblaze.com/company/policy/privacy" target="_blank" rel="noreferrer">Privacy bij Backblaze</a></td>
          </tr>
          <tr>
            <td><strong>GitHub Pages</strong></td>
            <td>Websitehosting en beveiligingslogboeken (zie §2.6)</td>
            <td><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noreferrer">Privacy bij GitHub</a></td>
          </tr>
          <tr>
            <td><strong>E-maildiensten van Google</strong></td>
            <td>Aflevering van correspondentie met de ondersteuning (zie §2.6)</td>
            <td><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Privacy bij Google</a></td>
          </tr>
          <tr>
            <td><strong>Apple MetricKit</strong></td>
            <td>Prestatiemetingen (zie §2.2)</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Privacy bij Apple</a></td>
          </tr>
        </tbody>
      </table>

      <h3>4.1 Doeleinden en rechtsgronden</h3>
      <p>
        Waar de gegevensbeschermingswetgeving van de EU of het Verenigd Koninkrijk van toepassing is, gelden de volgende rechtsgronden voor de doeleinden die wij
        bepalen. Een iOS-machtiging regelt de toegang tot het apparaat; zij vervangt op zichzelf niet de rechtsgrond
        of de afzonderlijke keuzes voor delen die hierboven zijn beschreven.
      </p>
      <ul>
        <li><strong>Gevraagde app-functies:</strong> De verwerking van lokale foto- en reisgegevens, opgevraagde kaarten en geselecteerde exports is noodzakelijk voor de uitvoering van onze overeenkomst met u, om de functies te leveren waarom u vraagt.</li>
        <li><strong>Aankopen en herstel:</strong> Transactie-identificatoren en gegevens over rechten worden verwerkt voor de uitvoering van onze overeenkomst en om Pro te leveren of te herstellen. Gegevens die op grond van toepasselijke boekhoudkundige of andere wetgeving moeten worden bewaard, worden verwerkt om aan die wettelijke verplichtingen te voldoen. Apple bepaalt zijn eigen rechtsgronden voor de verwerking van betalingen en accounts.</li>
        <li><strong>Optionele analyse, het delen van prestatiegegevens en configuratie-experimenten in versies met de privacy-update:</strong> Uw toestemming. U kunt deze intrekken in Instellingen zonder lokale kernfuncties te verliezen; de intrekking doet geen afbreuk aan de rechtmatigheid van de verwerking vóór de intrekking.</li>
        <li><strong>Delen van crash- en foutgegevens:</strong> Versies met de privacy-update gebruiken uw uitdrukkelijke toestemming. Versie 1.1 gebruikt een instelling die standaard aan staat met de mogelijkheid tot afmelden (opt-out), op grond van ons gerechtvaardigd belang bij het analyseren van storingen en het behouden van de betrouwbaarheid van de app; u kunt bezwaar maken en de instelling uitschakelen. Deze oudere standaardinstelling wordt niet als toestemming aangemerkt.</li>
        <li><strong>Oudere configuratie en beveiliging:</strong> De configuratie in versie 1.1 berust op ons gerechtvaardigd belang bij het leveren van functie-instellingen. Het beschermen van de app en het aanpakken van misbruik berust op onze gerechtvaardigde belangen, afgewogen tegen uw rechten. In versies met de privacy-update zijn configuratie op afstand en experimenten optioneel en berusten zij op toestemming, zoals hierboven vermeld; wij merken ze niet aan als noodzakelijk voor het gebruik van de app.</li>
        {/* 审校：§4.1 Support 末句 “handle legal claims” 译为 rechtsvorderingen af te handelen；AVG 第 17(3)(e) / 21(1) 条的官方说法是 “de instelling, uitoefening of onderbouwing van een rechtsvordering”。原文未引用条文，故未套用全句；如需与 AVG 措辞严格对齐请改。 */}
        <li><strong>Ondersteuning:</strong> Het beantwoorden van uw verzoek over de app of uw abonnement is noodzakelijk om u te helpen op grond van onze overeenkomst; voor overige correspondentie berusten wij op ons gerechtvaardigd belang bij het beantwoorden van vragen. Wij bewaren gegevens waar dat nodig is om te voldoen aan wettelijke verplichtingen of om rechtsvorderingen af te handelen.</li>
      </ul>

      <h3>4.2 Verwerkingslocaties en waarborgen bij doorgifte</h3>
      <p>
        Vertex Horizon Inc. is gevestigd in de Verenigde Staten. Onze contactpersoon voor privacy en ondersteuning bevindt zich in
        de Verenigde Staten; e-mailaanbieders kunnen berichten in andere landen verwerken.
        RevenueCat, Inc. levert onze diensten voor aankopen en rechten in
        de Verenigde Staten. Uw fotobibliotheek en lokale reisdatabase worden in het kader van deze diensten niet geüpload naar ons of naar
        RevenueCat.
      </p>
      <p>
        Wanneer Sentry-diagnostiek is ingeschakeld, worden rapporten opgeslagen in de Verenigde Staten. Met Sentry
        verbonden ondernemingen voor dienstverlening en technische ondersteuning kunnen relevante informatie ook verwerken in Oostenrijk,
        Canada en Nederland. Functional Software, Inc., handelend onder de naam Sentry, neemt momenteel
        deel aan het <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Swiss–U.S. Data Privacy Framework</a> (het Zwitsers-Amerikaanse kader voor gegevensbescherming) voor gedekte verwerking in de VS.
        Onze verwerkersovereenkomst met Sentry bevat modelcontractbepalingen die zijn aangepast aan het Zwitserse
        recht, als terugvaloptie wanneer dat kader een doorgifte niet dekt.
      </p>
      {/* 审校：§4.2 “standard contractual clauses” 译为 modelcontractbepalingen（欧盟委员会 2021/914 号实施决定荷兰语版用语）；AVG 第 46(2)(c) 条正文用 “standaardbepalingen inzake gegevensbescherming”。“data-processing agreement/addendum” 译为 verwerkersovereenkomst（AVG 第 28 条的通行荷兰语叫法）。 */}
      <p>
        Gedekte doorgiften vanuit Zwitserland aan{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> in de Verenigde Staten berusten op het Swiss–U.S. Data Privacy Framework.
        Op Zwitserse doorgiften aan Backblaze, Inc. en RevenueCat, Inc. waarvoor beperkingen gelden, zijn de
        modelcontractbepalingen van de Europese Commissie van toepassing, met Zwitserse aanpassingen, zoals
        opgenomen in respectievelijk de{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">verwerkersovereenkomst (data-processing addendum) van Backblaze</a> en de{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">verwerkersovereenkomst (data-processing addendum) van RevenueCat</a>.
        Deze regelingen betekenen niet dat elke verwerkingslocatie onder het Amerikaanse kader valt
        of dat Vertex Horizon Inc. zelf gecertificeerd is.
      </p>
      {/* 审校：§4.2 EU/EEA、英国到美国传输段为 2026-12-20 英文源新增，机翻待审。 */}
      <p>
        Waar de gegevensbeschermingswetgeving van de EU/EER of het Verenigd Koninkrijk van toepassing is, gelden
        voor doorgiften aan ontvangers in de Verenigde Staten de volgende waarborgen. Gedekte doorgiften aan{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> (voor Firebase, Google Analytics en de e-maildienst van Google Workspace waarmee onze supportcorrespondentie wordt bezorgd) en aan{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Functional Software, Inc. (Sentry)</a> berusten op het
        EU–U.S. Data Privacy Framework (het EU-Amerikaanse kader voor gegevensbescherming) en, voor gegevens uit het
        Verenigd Koninkrijk, op de Britse uitbreiding daarvan (UK Extension). Hun verwerkersovereenkomsten met ons
        bevatten de modelcontractbepalingen van de Europese Commissie, voor gegevens uit het Verenigd Koninkrijk
        aangevuld met het Britse addendum inzake internationale gegevensdoorgifte (UK International Data Transfer
        Addendum), als terugvaloptie wanneer dat kader een doorgifte niet dekt.
        Op doorgiften aan Backblaze, Inc. voor het downloaden van openbare kaartbestanden zijn de
        modelcontractbepalingen van de Europese Commissie van toepassing, voor gegevens uit het Verenigd
        Koninkrijk gewijzigd door het Britse addendum (UK Addendum), op grond van de{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">verwerkersovereenkomst (data-processing addendum) van Backblaze</a>. RevenueCat, Inc. neemt niet deel aan het kader; op
        doorgiften vanuit de EU/EER aan RevenueCat zijn de modelcontractbepalingen van de Europese Commissie van
        toepassing, en op doorgiften vanuit het Verenigd Koninkrijk het Britse addendum (UK Addendum) bij die
        bepalingen, zoals opgenomen in de{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">verwerkersovereenkomst (data-processing addendum) van RevenueCat</a>.
        Volgens het{' '}
        <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">privacybeleid van Apple</a> is Apple Distribution International Limited in Ierland
        verwerkingsverantwoordelijke voor persoonsgegevens van personen in de EER, het Verenigd Koninkrijk en
        Zwitserland, en vallen de internationale doorgiften van Apple onder modelcontractbepalingen. Deze regelingen
        betekenen niet dat Vertex Horizon Inc. zelf gecertificeerd is onder het Data Privacy Framework. Uw
        fotobibliotheek, lokale reisdatabase en de verwerking door Foundation Models op het apparaat maken geen deel
        uit van deze doorgiften.
      </p>
      <p>
        Bij Google-diensten is Google LLC in de Verenigde Staten betrokken en kan verwerking plaatsvinden in andere
        landen of gebieden. Google publiceert dienstspecifieke informatie over{' '}
        <a href="https://business.safety.google/adssubprocessors/" target="_blank" rel="noreferrer">de locaties van Analytics-aanbieders</a>,{' '}
        <a href="https://firebase.google.com/support/privacy#data_storage_and_processing_locations" target="_blank" rel="noreferrer">de wereldwijde verwerkingslocaties van Firebase</a> en{' '}
        <a href="https://firebase.google.com/terms/subprocessors" target="_blank" rel="noreferrer">ondersteuningsaanbieders</a>, en over{' '}
        <a href="https://workspace.google.com/terms/subprocessors/" target="_blank" rel="noreferrer">de verwerkings- en ondersteuningslanden van Workspace</a>.
        Deze beschrijven mogelijke dienstlocaties; uw gegevens worden niet noodzakelijk op elke
        vermelde locatie verwerkt. De vestigingsplaatsen van Analytics-aanbieders zijn geen vaste opslaglocaties voor gegevens.
        De andere aanbieders van bronnen en websites die in dit beleid worden beschreven, kunnen verbindingsinformatie
        eveneens buiten uw land verwerken.
        U kunt contact met ons opnemen voor de dienstspecifieke verwerkingslocaties en waarborgen die relevant zijn voor
        uw gegevens, en een kopie van de toepasselijke waarborgen opvragen waar beschikbaar, met de
        nodige weglatingen ter bescherming van gegevens van anderen en van vertrouwelijke voorwaarden.
      </p>

      <h3>4.3 Bewaartermijnen</h3>
      <ul>
        <li><strong>Lokale inhoud:</strong> Opgeslagen totdat u de betreffende lokale gegevens verwijdert of de app verwijdert, met inachtneming van afzonderlijke exports, apparaatback-ups en het opruimen van de app, zoals beschreven in §1.1. Afbeeldingen in de cache kunnen eerder worden verwijderd.</li>
        <li><strong>Diagnostiek en analyse:</strong> De bewaartermijn hangt af van de ingestelde instellingen bij de aanbieder en de tijd die nodig is om storingen te onderzoeken of het gebruik van de betreffende functie te evalueren. Wij verwijderen of anonimiseren gegevens wanneer ze voor die doeleinden niet meer nodig zijn, tenzij een wettelijke verplichting of een lopende vordering bewaring vereist. Het uitschakelen van delen stopt het overeenkomstige delen in de toekomst; het is geen verzoek tot verwijdering van eerdere gegevens.</li>
        <li><strong>Instellingen van Google Analytics:</strong> Zoals gecontroleerd op 1 oktober 2026 is de bewaartermijn voor gebruikers- en gebeurtenisgegevens ingesteld op 14 maanden. De timer voor gebruikersgegevens begint opnieuw bij nieuwe activiteit, zodat gegevens die aan een actieve gebruikersidentificator zijn gekoppeld langer bewaard kunnen blijven. Deze instelling beperkt de meeste standaard geaggregeerde rapporten en onafhankelijke kopieën in andere diensten niet. <a href="https://support.google.com/analytics/answer/7667196?hl=en" target="_blank" rel="noreferrer">Google licht deze beperkingen toe</a>. Het wijzigen van een voorkeur voor delen verwijdert deze eerdere gegevens op zichzelf niet.</li>
        <li><strong>Aankoopgegevens:</strong> Bewaard voor zover nodig om rechten te leveren en te herstellen en om terugbetalingen of geschillen af te handelen, en gedurende een eventuele toepasselijke wettelijke bewaartermijn. Apple bepaalt zelf hoe lang het zijn eigen betalingsgegevens bewaart.</li>
        <li><strong>Ondersteuning:</strong> Bewaard zolang uw verzoek en eventuele noodzakelijke opvolging worden afgehandeld, en daarna verwijderd wanneer ze niet langer nodig zijn, met uitzondering van gegevens die nodig zijn voor wettelijke verplichtingen of vorderingen.</li>
      </ul>
      <p>
        Wij beloven geen enkele, uniforme bewaartermijn voor alle systemen van aanbieders. Neem contact met ons op voor de
        actuele instellingen of om verwijdering te vragen van gegevens die op u betrekking hebben. Kopieën in back-upsystemen van aanbieders
        kunnen bewaard blijven totdat de normale verwijderingscycli van die systemen zijn voltooid; wettelijke uitzonderingen
        op verwijdering lichten wij toe wanneer die op uw verzoek van toepassing zijn.
      </p>

      <OptionalTransferDetails language="nl" />

      <h2>5. In-app-aankopen (Mapvoy Pro)</h2>
      <p>
        Mapvoy biedt abonnementsproducten aan (‘Mapvoy Pro’). Abonnementstransacties worden afgehandeld door Apple.
        RevenueCat verwerkt de transactiegeschiedenis, de abonnementsstatus en de app-identificatoren die in §2.4 zijn beschreven.
        Wij zien uw Apple Account, betaalmethode of factuuradres niet.
      </p>
      <p>Zo beheert u uw abonnement of zegt u het op:</p>
      <ol>
        <li>Open de app Instellingen op uw iPhone</li>
        <li>Tik bovenaan op uw naam</li>
        <li>Tik op <strong>Abonnementen</strong></li>
        <li>Kies Mapvoy</li>
      </ol>
      <p>
        Het terugbetalingsproces van Apple is van toepassing, zonder afbreuk te doen aan dwingende consumentenrechten.
        Zie <a href="https://support.apple.com/nl-nl/HT202039" target="_blank" rel="noreferrer">Abonnementen bij Apple</a>.
      </p>

      <h2>6. Privacy van kinderen</h2>
      <p>
        Mapvoy is niet gericht op kinderen jonger dan 13 jaar. Als u denkt dat een kind persoonsgegevens aan ons
        heeft verstrekt, neem dan contact met ons op zodat wij het verzoek kunnen onderzoeken en afhandelen.
      </p>
      <p>
        Lokale regels kunnen een hogere leeftijd vaststellen voor het zelfstandig geven van toestemming voor het optioneel delen van gegevens.
        In versies met de regionale bevestiging voor delen wordt u bij het inschakelen van gebruiksanalyse of
        crashrapporten gevraagd te bevestigen dat u volgens de regels van de plaats waar u woont zelf toestemming kunt geven.
        Als u dat niet kunt bevestigen, laat dat delen dan uitgeschakeld; lokale kernfuncties blijven beschikbaar.
        De verklaring legt op uw apparaat alleen de versie van de kennisgeving en het tijdstip vast. Zij verzamelt
        uw geboortedatum of land niet, wordt niet naar een analysedienst gestuurd en is geen geverifieerd bewijs van leeftijd
        of ouderlijke toestemming. Een eerder opgeslagen voorkeur voor delen wordt niet als nieuwe verklaring behandeld.
      </p>
      {/* 审校：§6 列举的同意年龄未包括比利时（比利时 2018 年 7 月 30 日法第 7 条为 13 岁）。本译本面向荷兰与比利时荷语用户；按要求未自行补写，请法务判断英文源是否需要补列比利时。荷兰 16 岁（UAVG 第 5 条）已在原文中。 */}
      <p>
        Voor dit optionele delen is de leeftijd waarop u zelf toestemming kunt geven 13 jaar in Zweden, Finland en Portugal,
        14 jaar in Oostenrijk en Italië, 15 jaar in Denemarken en Tsjechië, en 16 jaar in Duitsland en Nederland. Bent u jonger, laat optioneel delen dan uitgeschakeld.
        Deze leeftijdsgrenzen verhogen niet de leeftijd voor het gebruik van de lokale functies van Mapvoy. U kunt
        delen altijd uitschakelen; de leeftijdsgrenzen beletten u niet om contact met ons op te nemen om uw toestemming in te trekken
        of vragen te stellen over uw privacyrechten.
      </p>

      <h2>7. Uw rechten</h2>
      <p>
        U kunt lokale app-gegevens en voorkeuren voor delen op uw apparaat beheren. Voor vragen of verzoeken
        over gegevens die wij verwerken of die aanbieders namens ons verwerken, kunt u contact met ons opnemen via het onderstaande adres.
        Afhankelijk van het toepasselijke recht kunt u verzoeken om inzage, rectificatie, wissing, beperking van de verwerking of
        overdraagbaarheid van gegevens, bezwaar maken tegen verwerking op grond van gerechtvaardigd belang, en uw toestemming intrekken zonder
        dat dit afbreuk doet aan de rechtmatigheid van eerdere verwerking. Deze rechten hebben wettelijke grenzen, die wij toelichten
        als ze van toepassing zijn. Wij nemen over u geen besluiten die uitsluitend op geautomatiseerde verwerking zijn gebaseerd en
        waaraan rechtsgevolgen zijn verbonden of die u anderszins in aanmerkelijke mate treffen.
      </p>
      <ul>
        <li><strong>Lokale gegevens:</strong> Uw opgeslagen reizen zijn beschikbaar in Mapvoy. Wij bewaren geen kopie op afstand van uw fotobibliotheek of reisdatabase en kunnen deze lokale gegevens niet van een server verwijderen. Beheer ze op uw apparaat met de onderstaande opties.</li>
        <li><strong>Verwijdering:</strong> Gebruik Instellingen → Gegevensbeheer voor lokale opties, of verwijder de app. Bij het opruimen van de app blijven gegevens behouden. Geen van beide handelingen verwijdert foto’s, externe exports of back-ups, Apple-abonnementen, aankoopgegevens of diagnostiek die aanbieders al hebben ontvangen. Verzoeken aan ons betreffen alleen gegevens die wij daadwerkelijk bewaren of die aanbieders namens ons verwerken, zoals correspondentie met de ondersteuning, aankoopgegevens of diagnostiek. Wij behandelen ze volgens de toepasselijke rechten en bewaarplichten; wij lichten toe als er geen overeenkomende gegevens worden bewaard of als een wettelijke bewaarplicht van toepassing is. Verzoeken over uw Apple-account of betalingen kunt u ook aan Apple richten.</li>
        {/* 审校：§7 Export：App 内菜单项 “Export Data” 在 Localizable 里是 Exporteer gegevens（与 ui_labels 一致），但 Pro.xcstrings 的导出页导航标题是 Gegevens exporteren，两处不一致；此处按菜单项取 Exporteer gegevens，请与 App 文案审校一起定。“Backup & Restore” 取 App 现行译名 Reservekopie en terugzetten。 */}
        <li><strong>Export:</strong> Instellingen → Gegevensbeheer → Exporteer gegevens biedt geselecteerde gegevens in JSON, CSV of GPX. Deze bestanden zijn geen volledige, herstelbare back-up en bevatten geen originele fotobestanden of alle bewerkingen en instellingen. In versies met de privacy-update bewaart de afzonderlijke functie ‘Reservekopie en terugzetten’ de ondersteunde persoonlijke gegevens; zij kopieert geen originele bestanden uit Foto’s en niet elke voorkeur.</li>
        <li><strong>Opties voor delen:</strong> Instellingen → Privacy en beveiliging → Deel gebruiksanalyse / Deel crashrapporten. Uitschakelen stopt het overeenkomstige delen; het wist geen rapporten die eerder zijn ontvangen.</li>
      </ul>
      <p>
        Op verzoeken op grond van rechten naar EU- of VK-recht reageren wij onverwijld en in de regel binnen één kalendermaand.
        Waar de wet een verlenging toestaat wegens de complexiteit of het aantal verzoeken, kunnen wij die termijn
        met ten hoogste twee maanden verlengen en lichten wij de reden binnen de eerste maand toe. Wij kunnen
        om evenredige informatie vragen om uw identiteit te verifiëren of de betreffende installatiegegevens
        te identificeren. Stuur ons niet uw fotobibliotheek of volledige locatiegeschiedenis per e-mail alleen om een verzoek te doen.
      </p>
      <p>
        Op Canadese verzoeken om inzage en correctie reageren wij binnen de termijn die het
        toepasselijke federale of provinciale recht voorschrijft, normaal gesproken 30 dagen. Op verzoeken om inzage en correctie uit Québec
        reageren wij schriftelijk binnen 30 dagen. Wij lichten een eventuele weigering en de beschikbare
        herzieningsprocedure toe. Een verlenging is alleen van toepassing waar het betreffende recht die toestaat en wij
        de vereiste kennisgeving doen. U kunt in het Engels of het Frans contact met ons opnemen.
      </p>
      {/* 审校：§7 / §10 “privacy officer” 译为 privacyfunctionaris，刻意不用 AVG 第 37–39 条的 functionaris voor gegevensbescherming（DPO），因为英文源并未声明已依 AVG 指定 DPO；若公司确有 DPO 指定，请改。 */}
      <p>
        Om een privacyklacht in te dienen, ook vanuit Québec, kunt u onze privacyfunctionaris e-mailen via het
        onderstaande adres en uw bezwaar omschrijven. Wij onderzoeken de klacht op passende wijze, houden u op de hoogte
        van de voortgang en delen de uitkomst onverwijld mee. Bij klachten over gegevensbescherming in het VK
        bevestigen wij de ontvangst binnen 30 dagen. Er is geen speciaal formulier of betaalde dienst nodig.
      </p>
      {/* 审校：§7 监管机构清单列了 ICO、爱尔兰 DPC、CNIL、CNPD、IDPC、FDPIC，未列荷兰 Autoriteit Persoonsgegevens 或比利时 Gegevensbeschermingsautoriteit。原文 “your local data-protection authority” 已涵盖；按要求未自行添加，请法务判断是否要在英文源补列。 */}
      <p>
        U kunt een klacht indienen bij uw lokale toezichthoudende autoriteit voor gegevensbescherming of een beroep doen op de rechter. In het VK
        neemt u contact op met het <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">Information Commissioner’s Office</a>;
        in Ierland met de <a href="https://www.dataprotection.ie/en/individuals/exercising-your-rights/complaints-handling-investigations-and-enforcement-individuals" target="_blank" rel="noreferrer">Data Protection Commission</a>.
        U kunt ook contact opnemen met <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer">CNIL (Frankrijk)</a>,{' '}
        <a href="https://cnpd.public.lu/en/particuliers/faire-valoir/formulaire-plainte.html" target="_blank" rel="noreferrer">CNPD (Luxemburg)</a>,{' '}
        <a href="https://idpc.org.mt/for-individuals/" target="_blank" rel="noreferrer">IDPC (Malta)</a>,{' '}
        <a href="https://www.edoeb.admin.ch/en" target="_blank" rel="noreferrer">FDPIC (Zwitserland)</a> of de bevoegde Canadese federale of provinciale autoriteit.
        U hoeft niet van die rechten af te zien om eerst contact met ons op te nemen.
      </p>
      <p>
        Voor vragen: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <p>
        Op verzoeken om inzage of correctie op grond van de Privacy Act van Nieuw-Zeeland nemen wij zo spoedig als
        redelijkerwijs mogelijk is, en binnen 20 werkdagen, een beslissing en delen wij die mee, tenzij een wettige
        verlenging van toepassing is. Als wij deze termijn verlengen, laten wij u dat binnen die 20 werkdagen weten,
        lichten wij de reden en de nieuwe termijn toe en vertellen wij u hoe u een klacht kunt indienen bij de{' '}
        <a href="https://www.privacy.org.nz/your-rights/making-a-complaint/" target="_blank" rel="noreferrer">New Zealand Privacy Commissioner</a>.
      </p>
      <h2>8. Gegevensbeveiliging</h2>
      <ul>
        <li>Uw foto’s, locaties en reisgegevens worden op uw apparaat opgeslagen en beschermd door de sandbox-isolatie van iOS.</li>
        <li>Al het netwerkverkeer dat Mapvoy wel genereert, gebruikt HTTPS/TLS.</li>
        <li>Wij beperken het delen buiten het apparaat tot de hierboven beschreven doeleinden. Geen enkele methode van opslag of verzending is zonder risico. Beveilig uw apparaat, back-ups en geëxporteerde locatiegegevens, en controleer de bestemming voordat u iets deelt.</li>
      </ul>

      <h2>9. Wijzigingen in dit beleid</h2>
      <p>
        Wij kunnen dit privacybeleid bijwerken. De datum ‘Laatst bijgewerkt’ bovenaan geeft de meest recente wijziging aan.
        Wezenlijke wijzigingen worden via een melding in de app bekendgemaakt.
      </p>

      <h2>10. Contact</h2>
      <p>
        Onze privacyfunctionaris behandelt vragen en verzoeken over gegevensbescherming, ook uit
        Singapore. U kunt contact met deze functionaris opnemen via <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      <p>
        <strong>E-mail:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Verwerkingsverantwoordelijke:</strong> Vertex Horizon Inc.<br />
        <strong>Postadres:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Zakelijk telefoonnummer:</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        Opgericht in Delaware, Verenigde Staten, op 17 februari 2026. Registratieautoriteit:
        Delaware Secretary of State, Division of Corporations. Dossiernummer in Delaware: 10514361.
        Vertegenwoordigd door Guikai Huang, President en Chief Executive Officer.
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/terms/nl')} navigate={navigate}>Gebruiksvoorwaarden</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Ondersteuning</NavLink>
        </span>
      </div>
    </article>
  )
}
