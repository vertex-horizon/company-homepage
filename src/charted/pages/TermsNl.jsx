import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：荷兰语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）。
 *
 * 发布条件：懂荷兰 / 比利时消费者法的审校者审校通过，删除页面顶部的 LegalDraftNotice，
 * 并把 routeMetadata.js 里本页的 draft 改为 false，之后才算发布。英文版是事实与义务的权威来源；
 * 本译本与英文版冲突时以英文版为准，事实变化先改英文源再重译。
 *
 * 译法约定：两地通用的标准荷兰语，正式语体 u；statutory withdrawal 译 wettelijk herroepingsrecht，
 * 取消订阅续订译 opzeggen（与 herroeping 区分）；软件许可仍由 Apple Standard EULA 规定，本页不另授许可。
 * App 菜单名取 App 荷兰语界面，查不到的保留英文原名加引号并加审校注释。
 */
export default function TermsNl({ navigate }) {
  return (
    <article className="c-doc" lang="nl">
      <header>
        <h1>Gebruiksvoorwaarden</h1>
        <div className="c-doc-meta">
          <span><strong>Laatst bijgewerkt:</strong> 2 november 2026</span>
          <span><strong>Ingangsdatum:</strong> 1 oktober 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/terms">Machinaal vertaald concept in afwachting van juridische controle, nog niet van kracht; momenteel geldt de Engelse versie.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Naam van de app:</strong> Mapvoy. De aanbieder is Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="terms" current="termsNl" navigate={navigate} />
      <p>
        Mapvoy wordt aangeboden door <strong>Vertex Horizon Inc.</strong> Deze voorwaarden beschrijven onze app en
        de regelingen voor aankopen en ondersteuning. Uw licentie voor de app wordt beheerst door de{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noreferrer">Standard EULA</a> (standaard licentieovereenkomst voor eindgebruikers) van Apple.
        Deze pagina is een aanvullende kennisgeving, geen afzonderlijke softwarelicentie en geen Custom EULA (aangepaste licentieovereenkomst).
        Niets hierin ontneemt u rechten of rechtsmiddelen die wij volgens het toepasselijke recht niet mogen uitsluiten.
      </p>
      <p>
        <strong>Versie-opmerking:</strong> Functies en privacyopties kunnen per geïnstalleerde versie verschillen. Raadpleeg de
        informatie voor de versie van uw geïnstalleerde app en het privacybeleid. Het publiceren van deze voorwaarden verandert
        niets aan de werking van een oudere geïnstalleerde app en wijzigt een bestaande aankoop niet met terugwerkende kracht.
      </p>

      {/* 审校：开头语言段原文只说英文版和法文版可免费获得、购买前可查看法文版。按要求照译，未改成“荷兰语版也可获得”。本页发布后是否、如何改写（例如加入荷兰语版、说明以英文版为准），以及 “mandatory language right” 对荷兰 / 比利时读者的含义（比利时 WER 第 VI 卷对荷兰语区的语言要求），由法务决定。 */}
      <p>
        Een Engelse en een Franse versie van deze kennisgeving en van ons privacybeleid zijn zonder
        extra kosten beschikbaar. U kunt de Franse versie raadplegen voordat u een aankoop doet. De App
        Store toont bij de aankoop het bedrag, de factureringsperiode, de aanbieding en de transactievoorwaarden van Apple.
        Als u voor het Engels kiest, doet u geen afstand van een dwingend taalrecht.
      </p>

      <h2>1. Leeftijd en verantwoord gebruik</h2>
      <p>
        Mapvoy is bedoeld voor personen van 13 jaar en ouder. Als u jonger bent dan de leeftijd die waar u woont vereist is om
        een overeenkomst aan te gaan of een aankoop te doen, vraag dan toestemming en hulp aan uw ouder of voogd.
        Deze leeftijdsvermelding is geen leeftijdsverificatie en geen dienst voor ouderlijke
        toestemming. Mapvoy is niet ontworpen als dienst voor kinderen. Een ouder of voogd kan contact met
        ons opnemen over de gegevens van een kind, zoals uitgelegd in ons privacybeleid.
      </p>
      <p>
        Gebruik Mapvoy rechtmatig en respecteer de rechten van anderen bij het importeren, exporteren of delen van
        inhoud. Het gebruik van en de beperkingen op de softwarelicentie zijn vastgelegd in de Standard EULA,
        met inachtneming van het toepasselijke recht en de licenties van meegeleverde onderdelen van derden.
      </p>

      <h2>2. Uw inhoud en de grenzen van de app</h2>
      <p>
        U behoudt de rechten die u hebt op uw foto’s en andere inhoud. Wij verkrijgen geen eigendom
        van uw lokale inhoud alleen omdat u Mapvoy gebruikt. Mapvoy leest datums en locaties van foto’s,
        toont afbeeldingen en analyseert ze op uw apparaat om reisregistraties te ordenen. De app
        wijzigt uw originelen in Apple Foto’s niet en uploadt uw fotobibliotheek of lokale reisdatabase niet naar
        onze servers of naar een AI-clouddienst. Apple Foto’s kan iCloud-afbeeldingen downloaden wanneer dat nodig is.
        Netwerkdiensten ondersteunen aankopen, opgevraagde kaarten en adressen, app-configuratie en
        technisch delen, zoals beschreven in ons{' '}
        <NavLink to={productPath('/privacy/nl')} navigate={navigate}>privacybeleid</NavLink>,
        inclusief de keuzes en grenzen van de geïnstalleerde versie. U bepaalt zelf welke exports en deelacties
        u start. Verzoeken over gegevens die wij daadwerkelijk bewaren of die aanbieders voor ons verwerken,
        worden behandeld zoals beschreven in het privacybeleid.
      </p>
      <p>
        Registraties, herkende plaatsen, schattingen van afstanden in rechte lijn, kaartgrenzen en gegenereerde
        tekst kunnen onvolledig of onjuist zijn. Ze zijn geen bewijs van een gemeten route, van het betreden van een
        plaats of van een politieke of juridische grens. Controleer gegenereerde inhoud voordat u die deelt.
        Mapvoy is niet bedoeld voor navigatie, hulpverlening in noodsituaties, grensoverschrijding of het bepalen van
        de bevoegde rechtsmacht.
      </p>
      <p>
        Gegenereerde reisteksten vereisen iOS 26 of nieuwer en Apple Intelligence die op uw
        apparaat beschikbaar is, inclusief een ondersteund apparaat, een ondersteunde taal en regio en gebruiksklare modellen. Als dat niet beschikbaar is,
        gebruikt Mapvoy lokale samenvattingen op basis van sjablonen. De aankoop van Pro schakelt Apple Intelligence niet in.
      </p>
      <p>
        Gegevensexport levert geselecteerde registraties op in JSON, CSV of GPX. Deze bevat geen originele foto’s
        of alle bewerkingen en instellingen en kan niet worden geïmporteerd om Mapvoy te herstellen. Waar beschikbaar in uw geïnstalleerde versie, bewaart de afzonderlijke functie ‘Reservekopie
        en terugzetten’ de daarin vermelde persoonlijke registraties in een onversleuteld JSON-bestand en
        vereist zij voor het terugzetten een lege Mapvoy-bibliotheek; zij herstelt geen originele foto’s,
        niet elke voorkeur en geen aankopen. Bewaar geëxporteerde bestanden op een vertrouwde locatie. Het verwijderen van lokale
        registraties of van de app verwijdert geen exports of back-ups die elders zijn opgeslagen, geen originelen in Apple Foto’s,
        geen aankoopgegevens en geen rapporten die aanbieders al hebben ontvangen.
      </p>

      <h2>3. Aankopen van Mapvoy Pro</h2>
      {/* 审校：§3 / §4 英文源仍写 “Version 1.1.1”（当前发布线为 App 1.3.0），属英文源本身是否过时的问题，照译未改，请先核对英文源。 */}
      <p>
        Maand- en jaarabonnementen zijn automatisch verlengbare abonnementen. Versie 1.1.1 toont de prijzen
        die de App Store teruggeeft in de valuta van uw storefront (het land of de regio van uw App Store), zonder een vaste
        prijs in Amerikaanse dollars te tonen wanneer er geen prijsinformatie beschikbaar is. De aankoopbevestiging van Apple toont het
        toepasselijke bedrag, de factureringsperiode en de aanbieding. Een jaarbedrag gedeeld door twaalf dient alleen ter
        vergelijking: het jaarabonnement wordt per jaar gefactureerd.
      </p>
      <p>
        Actuele catalogusprijzen en besparingsvergelijkingen kunnen afwijken van de werkelijke verlengingsvoorwaarden
        van een bestaande abonnee. Controleer de abonnementsinstellingen van Apple voor uw volgende afschrijving. Prijswijzigingen
        volgen de vereisten van Apple voor kennisgeving en instemming die gelden voor uw abonnement en storefront.
      </p>
      <p>
        Een gratis introductieproefperiode is alleen beschikbaar als StoreKit vaststelt dat u in aanmerking komt voor de
        getoonde aanbieding. Een proefperiode wordt niet aan elke nieuwe gebruiker beloofd. Controleer de bevestiging van Apple en
        de uiterste opzegdatum. Apple raadt aan een proefperiode ten minste 24 uur voor het einde op te zeggen
        als u niet wilt dat deze wordt verlengd. Na afloop van een aanbieding wordt het abonnement verlengd op de voorwaarden die Apple
        toont, tenzij het is opgezegd. Landspecifieke opzeggingsregels en dwingende rechten blijven
        van toepassing.
      </p>
      <p>
        Levenslange toegang wordt niet aangeboden als openbaar abonnement dat rechtstreeks kan worden gekocht. Geldige cadeaucodes voor aanbiedingen kunnen
        levenslange of andere Pro-toegang geven waar die worden aangeboden; de bevestiging bij het inwisselen bepaalt
        de aanbieding, eventuele kosten en de duur ervan. Een levenslang lidmaatschap wordt zelf niet verlengd.
        Het inwisselen ervan zegt een afzonderlijk bestaand maand- of jaarabonnement niet op.
      </p>

      <h2>4. Beheren, opzeggen, herstellen of een terugbetaling aanvragen</h2>
      {/* 审校：§4 App 菜单路径中 “Your Mapvoy Pro” 与 “Manage or Cancel Subscription” 在 App 现行荷兰语字符串目录里查不到（现行最接近的是 Mapvoy Pro 与 Beheer abonnement），按规则保留英文原名加引号；“Settings → Profile” 取 App 荷兰语界面 Instellingen → Profiel。iPhone 系统路径按荷兰语 iOS：Instellingen → uw naam → Abonnementen。Apple 帮助链接改为 nl-nl 区路径（比利时读者 Apple 也有 nl-be，内容相同）。 */}
      <p>
        Open in versie 1.1.1 Instellingen → Profiel → ‘Your Mapvoy Pro’ → ‘Manage or Cancel Subscription’
        om het beheerpaneel van Apple direct te openen. U kunt ook op uw iPhone Instellingen → uw
        naam → Abonnementen → Mapvoy openen en de opzeginstructies van Apple volgen. Gebruik het
        Apple Account dat aan de aankoop is gekoppeld. Wanneer de toegang eindigt, wordt door Apple getoond en kan
        afhangen van de aanbieding en uw regio. Het verwijderen of opruimen van Mapvoy, het verwijderen van lokale gegevens
        of het inwisselen van een cadeau zegt een bestaand abonnement niet op. Zie de{' '}
        <a href="https://support.apple.com/nl-nl/118428" target="_blank" rel="noreferrer">opzeginstructies</a> van Apple.
      </p>
      <p>
        Gebruik ‘Herstel aankopen’ in de app om beschikbare rechten terug te krijgen die aan uw Apple-aankoop
        zijn gekoppeld. Het herstellen van aankopen herstelt niet uw lokale reisdatabase of externe
        back-upbestanden.
      </p>
      <p>
        Vraag voor een aankoop die door Apple is gefactureerd een terugbetaling aan via{' '}
        <a href="https://reportaproblem.apple.com" target="_blank" rel="noreferrer">reportaproblem.apple.com</a>.
        Het terugbetalingsproces van Apple vervangt of beperkt geen wettelijk recht op herroeping,
        opzegging of terugbetaling of ander rechtsmiddel dat u mogelijk hebt. Neem contact met ons op als u hulp nodig hebt bij
        de app of bij een verzoek over consumentenrechten. Wij garanderen niet dat elk verzoek in aanmerking komt voor
        een terugbetaling. Zie de{' '}
        <a href="https://support.apple.com/nl-nl/118223" target="_blank" rel="noreferrer">informatie over terugbetalingen</a> van Apple.
      </p>

      {/* 审校：§4 德奥撤回权段落按要求原样保留，未增加荷兰 / 比利时的 herroepingsrecht（BW 6:230o 起 / WER VI.47 起）说明；英文源对荷比读者没有对应提示，是否需要在英文源补写由法务决定。 */}
      <p>
        <strong>Duitsland en Oostenrijk — wettelijk herroepingsrecht:</strong> Voor aankopen die door Apple worden gefactureerd,
        beschrijven de huidige voorwaarden van Apple een optie om een transactie te herroepen in de aankoopgeschiedenis van uw Apple Account.
        Waar een herroepingsrecht van toepassing is, selecteert u de bestelling, kiest u die optie
        en volgt u de bevestigingsstappen; Apple geeft aan dat het een ontvangstbevestiging per e-mail stuurt.
        Dit staat los van het opzeggen van de verlenging van een abonnement. De toepasselijke termijnen en voorwaarden,
        waaronder een eventueel rechtsgeldig verval van het recht bij onmiddellijke digitale levering, worden toegelicht in de{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/de/terms.html" target="_blank" rel="noreferrer">Duitse voorwaarden</a>{' '}
        en{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/at/terms.html" target="_blank" rel="noreferrer">Oostenrijkse voorwaarden</a> van Apple.
        Neem contact met ons op voor ondersteuning bij de app of vragen over uw dwingende rechten.
      </p>

      <h2>5. Dwingende rechten en wijzigingen</h2>
      <p>
        Dwingende consumentenbescherming, garanties en rechtsmiddelen zijn van toepassing. Dit omvat rechten op grond van
        toepasselijk EU- of VK-recht en, waar relevant, het Australische en Nieuw-Zeelandse consumentenrecht, en
        rechten elders die rechtens niet kunnen worden uitgesloten. Niets hierin legt een exclusieve
        bevoegdheid van Californische rechters op, doet afstand van die rechten of ontneemt u het recht om de bevoegde lokale rechter
        of een wettelijke geschillenprocedure te gebruiken.
      </p>
      {/* 审校：§5 “guarantees” 译为 garanties。在荷兰 / 比利时消费者法里，法定保障通常称 conformiteit / wettelijke garantie（荷兰 BW 7:17、7:50aa 起；比利时民法典中消费品与数字内容的对应条款），与商业 garantie 有别；请确认是否改为 “wettelijke garanties (conformiteit)”。 */}
      <p>
        Wij streven ernaar de app te onderhouden, maar kunnen niet beloven dat gegenereerde tekst, kaartgegevens van derden
        of elke functie altijd beschikbaar of foutloos zal zijn. Toepasselijke garanties en verplichtingen
        blijven van toepassing. Bepalingen over de softwarelicentie in de Standard EULA blijven onderworpen aan de voorwaarden daarvan
        en aan dwingend lokaal recht; deze aanvullende kennisgeving voegt geen algemene uitsluiting van garanties
        en geen aansprakelijkheidsbeperking toe.
      </p>
      <p>
        Als de voorwaarden of betaalde functies wezenlijk wijzigen, zullen wij u daarover op passende wijze informeren en waar vereist
        uw instemming vragen. Een gepubliceerde datum alleen wijzigt geen bestaande aankoopvoorwaarden
        en geldt niet als toestemming voor aanvullende verwerking van persoonsgegevens.
      </p>
      <p>
        Voor maand- en jaarabonnementen op Pro waarop het Franse consumentenrecht van toepassing is, zie de
        kennisgeving over de wettelijke garantie in artikel 5.1 van de{' '}
        <NavLink to={productPath('/terms/fr')} navigate={navigate} hrefLang="fr" lang="fr">conditions en français</NavLink> (Franse versie van deze voorwaarden).
        Deze kennisgeving verkort geen toegang die met een cadeaucode is verleend. U kunt via de onderstaande gegevens contact opnemen met Vertex Horizon Inc.
        voor garantieverzoeken die met de app te maken hebben; de procedures van Apple voor aankopen en terugbetalingen die door Apple zijn gefactureerd,
        blijven beschikbaar zoals beschreven in artikel 4.
      </p>

      <h2>6. Contact en kennisgevingen van derden</h2>
      <p><strong>Vertex Horizon Inc.</strong></p>
      <p>
        <strong>E-mail:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Postadres:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Zakelijk telefoonnummer:</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        Opgericht in Delaware, Verenigde Staten, op 17 februari 2026. Registratieautoriteit:
        Delaware Secretary of State, Division of Corporations. Dossiernummer in Delaware: 10514361.
        Vertegenwoordigd door Guikai Huang, President en Chief Executive Officer.
      </p>
      <p>
        Zie Instellingen → Over → Kennisgevingen van derden in de app voor de licenties en naamsvermeldingen van meegeleverde onderdelen
        en bronnen. Het gebruik van die bronnen houdt geen goedkeuring door de makers ervan
        in.
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/privacy/nl')} navigate={navigate}>Privacybeleid</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Ondersteuning</NavLink>
        </span>
      </div>
    </article>
  )
}
