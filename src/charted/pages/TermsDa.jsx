import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：丹麦语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）；2026-12-20 按英文源修订同步：§4.2 EU/EEA、英国传输依据，条款版本号与菜单路径，Apple Account。
 *
 * 发布条件：当地懂丹麦消费者法（Forbrugeraftaleloven 等）与数据保护法的人审校通过、删除下方 LegalDraftNotice、
 * routeMetadata 里本页 draft 改为 false 之后才算发布。英文 Terms.jsx 是事实与义务的权威来源，
 * 本页只做逐句翻译，不新增丹麦条款，也不删德奥撤回权、法国保证说明等针对其他国家的段落。
 *
 * 译法约定：语体 du；cancel = opsige、billed = opkræves、withdrawal right = fortrydelsesret、
 * remedies = beføjelser、mandatory = ufravigelig。App 菜单名取 claude/l10n-da-75bd83 分支 .xcstrings 的丹麦语值，
 * iOS 系统路径取 iOS 26.2 da.lproj（Indstillinger → dit navn → Abonnementer、Købshistorik、Apple-konto）。
 * 文中 {/* 审校：… *\/} 注释是汇总给法务的审校项。
 */
export default function TermsDa({ navigate }) {
  return (
    <article className="c-doc" lang="da">
      <header>
        <h1>Brugsvilkår</h1>
        <div className="c-doc-meta">
          <span><strong>Sidst opdateret:</strong> 20. december 2026</span>
          <span><strong>Ikrafttrædelsesdato:</strong> 1. oktober 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/terms">Maskinoversat udkast, der afventer juridisk gennemgang og endnu ikke er gældende; indtil videre gælder den engelske version.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Appens navn:</strong> Mapvoy. Udbyderen er Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="terms" current="termsDa" navigate={navigate} />
      {/* 审校：开头段「Standard EULA」译为「Apples standardlicensaftale for slutbrugere (Standard EULA)」，「Custom EULA」译为「tilpasset licensaftale (Custom EULA)」并保留英文名，便于对照 Apple 文件；「rights or remedies」译 rettigheder eller beføjelser（丹麦消费者法上的违约救济统称），全文一致。 */}
      <p>
        Mapvoy leveres af <strong>Vertex Horizon Inc.</strong> Disse vilkår beskriver vores app og
        ordningerne for køb og support. Din licens til appen er reguleret af Apples{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noreferrer">standardlicensaftale for slutbrugere (Standard EULA)</a>.
        Denne side er en supplerende meddelelse, ikke en separat softwarelicens eller en tilpasset licensaftale (Custom EULA).
        Intet her fjerner rettigheder eller beføjelser, som gældende lov ikke tillader os at udelukke.
      </p>
      <p>
        <strong>Om versioner:</strong> Funktioner og privatlivsindstillinger kan variere mellem installerede versioner. Se
        oplysningerne for den version af appen, du har installeret, og privatlivspolitikken. Offentliggørelsen af disse vilkår ændrer
        ikke, hvordan en ældre installeret app fungerer, og ændrer ikke med tilbagevirkende kraft et eksisterende køb.
      </p>

      {/* 审校：本段按英文原文照译（只提英、法两种版本），未改成「丹麦语版本也可获得」。仓库 da-native-review.md 记录：以丹麦语营销时交易条款默认须为丹麦语（Forbrugeraftaleloven §8 stk. 3）。本段是否要改、怎么改（含「可在购买前阅读丹麦语版」的表述）请法务决定，并应先改英文源再同步各语言。 */}
      <p>
        Engelske og franske versioner af denne meddelelse og vores privatlivspolitik er tilgængelige uden
        ekstra betaling. Du kan læse den franske version, før du foretager et køb. App Store
        viser beløb, faktureringsperiode, tilbud og Apples transaktionsvilkår, når du køber.
        At vælge engelsk indebærer ikke et afkald på nogen ufravigelig sprogrettighed.
      </p>

      <h2>1. Aldersgrænse og ansvarlig brug</h2>
      <p>
        Mapvoy er beregnet til personer på 13 år og derover. Hvis du er under den alder, der kræves for at indgå
        en aftale eller foretage et køb der, hvor du bor, skal du have tilladelse og hjælp fra din forælder
        eller værge. Denne aldersangivelse er ikke en aldersbekræftelse eller en tjeneste til forældresamtykke.
        Mapvoy er ikke udformet som en tjeneste for børn. En forælder eller værge kan kontakte
        os om et barns oplysninger som forklaret i vores privatlivspolitik.
      </p>
      <p>
        Brug Mapvoy lovligt, og respekter andres rettigheder, når du importerer, eksporterer eller deler
        indhold. Brug af og begrænsninger i softwarelicensen er fastsat i Standard EULA,
        med forbehold for gældende lov og licenserne for medfølgende tredjepartskomponenter.
      </p>

      <h2>2. Dit indhold og appens begrænsninger</h2>
      <p>
        Du bevarer de rettigheder, du har til dine fotos og andet indhold. Vi opnår ikke ejendomsret
        til dit lokale indhold, blot fordi du bruger Mapvoy. Mapvoy læser datoer og lokaliteter for fotos,
        viser billeder og analyserer dem på din enhed for at organisere rejseregistreringer. Appen ændrer ikke
        dine originaler i Apple Fotos og uploader ikke dit fotobibliotek eller din lokale rejsedatabase til
        vores servere eller en AI-tjeneste i skyen. Apple Fotos kan hente iCloud-billeder, når det er nødvendigt.
        Netværkstjenester understøtter køb, kort og adresser, du anmoder om, appkonfiguration og
        teknisk deling som beskrevet i vores{' '}
        <NavLink to={productPath('/privacy/da')} navigate={navigate}>privatlivspolitik</NavLink>,
        herunder valgmulighederne og begrænsningerne i den installerede version. Du bestemmer selv over eksport og deling,
        som du sætter i gang. Anmodninger om registreringer, som vi faktisk har, eller som udbydere behandler for os,
        håndteres som beskrevet i privatlivspolitikken.
      </p>
      {/* 审校：§2「entry into a place」译为「at du har befundet dig på et sted」（证明到过某地），「determining legal jurisdiction」译为「fastslå, hvilken retskreds der er kompetent」；如英文原意指入境（entry into a country），请审校者改用 indrejse。 */}
      <p>
        Registreringer, fundne steder, anslåede afstande i lige linje, kortgrænser og genereret
        tekst kan være ufuldstændige eller unøjagtige. De er ikke bevis for en målt rute, for at du har befundet dig på et
        sted, eller for en politisk eller juridisk grænse. Gennemgå genereret indhold, før du deler det.
        Mapvoy er ikke beregnet til navigation, nødberedskab, grænsepassage eller til at fastslå,
        hvilken retskreds der er kompetent.
      </p>
      <p>
        Genereret rejsetekst kræver iOS 26 eller nyere og at Apple Intelligence er tilgængelig på din
        enhed, herunder understøttet enhed, sprog, område og klare modeller. Når det ikke er tilgængeligt,
        bruger Mapvoy lokale skabelonresuméer. Køb af Pro slår ikke Apple Intelligence til.
      </p>
      <p>
        Funktionen Eksporter data laver udvalgte registreringer i JSON, CSV eller GPX. Den indeholder ikke originale fotos
        eller alle redigeringer/indstillinger og kan ikke importeres for at gendanne Mapvoy. Hvor den er tilgængelig i din installerede version, bevarer den separate funktion Sikkerhedskopi &amp;
        gendannelse sine angivne personlige registreringer i en ukrypteret JSON-fil og
        kræver et tomt Mapvoy-bibliotek ved gendannelse; den gendanner ikke originale fotos,
        alle præferencer eller køb. Opbevar eksporterede filer et sikkert sted. Sletning af lokale
        registreringer eller af appen fjerner ikke eksporter eller sikkerhedskopier gemt andre steder, originaler i Apple Fotos,
        købsregistreringer eller rapporter, som udbydere allerede har modtaget.
      </p>

      <h2>3. Køb af Mapvoy Pro</h2>
      {/* 审校：§3「storefront」（App Store 国家／地区店面）在丹麦语 Apple 文案里没有统一叫法，本稿写「dit App Store-land/-område (storefront)」后文简称 storefront；「billed yearly」按 App 术语表译 opkræves årligt。 */}
      <p>
        Måneds- og årsabonnementer er abonnementer med automatisk fornyelse. Mapvoy viser de priser,
        som App Store returnerer, i valutaen for dit App Store-land/-område (storefront), uden at erstatte dem med en fast
        pris i amerikanske dollars, når priser ikke er tilgængelige. Apples købsbekræftelse viser det
        gældende beløb, faktureringsperiode og tilbud. Et årligt beløb divideret med tolv er kun en
        sammenligning: Årsabonnementet opkræves årligt.
      </p>
      <p>
        Aktuelle katalogpriser og sammenligninger af besparelser kan afvige fra en eksisterende abonnents
        faktiske fornyelsesvilkår. Tjek Apples abonnementsindstillinger for din næste opkrævning. Prisændringer
        følger Apples krav til meddelelse og samtykke for dit abonnement og din storefront.
      </p>
      <p>
        En gratis introduktionsprøveperiode er kun tilgængelig, hvis StoreKit identificerer dig som berettiget til det
        viste tilbud. En prøveperiode er ikke lovet alle nye brugere. Gennemgå Apples bekræftelse og
        fristen for opsigelse. Apple anbefaler, at du opsiger en prøveperiode mindst 24 timer før den udløber,
        hvis du ikke ønsker, at den fornyes. Efter et tilbud fornyes abonnementet på de vilkår, Apple
        viser, medmindre det opsiges. Landespecifikke regler for opsigelse og ufravigelige rettigheder gælder
        fortsat.
      </p>
      <p>
        Livstidsadgang tilbydes ikke som et offentligt abonnement til direkte køb. Gyldige gavekoder kan
        give livstidsadgang eller anden Pro-adgang, hvor de tilbydes; indløsningsbekræftelsen afgør
        tilbuddet, en eventuel betaling og varigheden. Livstidsmedlemskab fornyes ikke i sig selv.
        Indløsning opsiger ikke et separat eksisterende måneds- eller årsabonnement.
      </p>

      <h2>4. Administrer, opsig, gendan eller anmod om refusion</h2>
      {/* 审校：§4 / §6 App 内路径取丹麦语界面（claude/l10n-da-75bd83）：Indstillinger → Mapvoy Pro → Administrer abonnement；Indstillinger → Om & juridisk → Tredjepartsmeddelelser。丹麦语界面上线前的版本显示英文菜单名（Settings → Mapvoy Pro → Manage Subscription 等）；是否附英文原名请审校决定。 */}
      <p>
        I appen kan du åbne Indstillinger → Mapvoy Pro → Administrer abonnement
        for at åbne Apples administrationspanel direkte. Du kan også åbne Indstillinger på iPhone → dit
        navn → Abonnementer → Mapvoy og følge Apples vejledning i opsigelse. Brug den
        Apple-konto, der er knyttet til købet. Hvornår adgangen ophører, vises af Apple og kan
        afhænge af tilbuddet og dit område. Sletning eller aflastning af Mapvoy, sletning af lokale data
        eller indløsning af en gave opsiger ikke et eksisterende abonnement. Se Apples{' '}
        <a href="https://support.apple.com/da-dk/118428" target="_blank" rel="noreferrer">vejledning i opsigelse</a>.
      </p>
      <p>
        Brug Gendan køb i appen til at genskabe tilgængelige adgangsrettigheder, der er knyttet til dit køb hos Apple.
        Gendannelse af køb gendanner ikke din lokale rejsedatabase eller eksterne
        sikkerhedskopifiler.
      </p>
      <p>
        For et køb, der opkræves af Apple, kan du anmode om refusion på{' '}
        <a href="https://reportaproblem.apple.com" target="_blank" rel="noreferrer">reportaproblem.apple.com</a>.
        Apples refusionsproces erstatter eller begrænser ikke en eventuel lovbestemt fortrydelsesret,
        opsigelsesret, ret til refusion eller andre beføjelser, du måtte have. Kontakt os, hvis du har brug for hjælp til
        appen eller en anmodning vedrørende forbrugerrettigheder. Vi garanterer ikke, at enhver anmodning berettiger til
        refusion. Se Apples{' '}
        <a href="https://support.apple.com/da-dk/118223" target="_blank" rel="noreferrer">oplysninger om refusion</a>.
      </p>

      {/* 审校：§4 德奥段「statutory withdrawal / withdrawal right」译为 lovbestemt fortrydelsesret（丹麦消费者法同一欧盟概念）；「valid loss of the right for immediate digital delivery」译为「gyldigt bortfald af retten ved øjeblikkelig digital levering」。本段只适用于德国、奥地利，未改写为丹麦规则，请确认读者不会误以为这是对丹麦用户的说明。 */}
      <p>
        <strong>Tyskland og Østrig – lovbestemt fortrydelsesret:</strong> For køb, der opkræves af Apple,
        beskriver Apples gældende vilkår en mulighed for at fortryde en transaktion i købshistorikken for din Apple-konto.
        Hvor der gælder en fortrydelsesret, skal du vælge ordren, vælge denne mulighed
        og følge bekræftelsestrinnene; Apple oplyser, at der sendes en bekræftelse pr. e-mail.
        Dette er adskilt fra opsigelse af abonnementets fornyelse. Gældende frister og betingelser,
        herunder et eventuelt gyldigt bortfald af retten ved øjeblikkelig digital levering, er forklaret i Apples{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/de/terms.html" target="_blank" rel="noreferrer">tyske vilkår</a>{' '}
        og{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/at/terms.html" target="_blank" rel="noreferrer">østrigske vilkår</a>.
        Kontakt os for support til appen eller spørgsmål om dine ufravigelige rettigheder.
      </p>

      <h2>5. Ufravigelige rettigheder og ændringer</h2>
      {/* 审校：§5「exclusive California forum」译为「eksklusivt værneting i Californien」；「statutory dispute process」译为 lovbestemt tvistløsningsprocedure（丹麦对应 Forbrugerklagenævnet 等，但英文源未点名，本稿不新增）。 */}
      <p>
        Ufravigelig forbrugerbeskyttelse, garantier og beføjelser gælder. Dette omfatter rettigheder efter
        gældende EU-ret eller britisk ret og den australske og newzealandske forbrugerlovgivning, hvor det er relevant, samt
        rettigheder andre steder, som ikke lovligt kan udelukkes. Intet her pålægger et eksklusivt
        værneting i Californien, indebærer afkald på disse rettigheder eller fjerner retten til at bruge kompetente lokale domstole
        eller en lovbestemt tvistløsningsprocedure.
      </p>
      <p>
        Vi tilstræber at vedligeholde appen, men kan ikke love, at genereret tekst, kortdata fra tredjeparter
        eller alle funktioner altid vil være tilgængelige eller fejlfri. Gældende garantier og forpligtelser
        gælder fortsat. Bestemmelser om softwarelicens i Standard EULA er fortsat underlagt dens vilkår
        og ufravigelig lokal lovgivning; denne supplerende meddelelse indfører ingen yderligere generel
        garantifraskrivelse eller ansvarsbegrænsning.
      </p>
      <p>
        Hvis vilkårene eller betalte funktioner ændres væsentligt, giver vi passende meddelelse og indhenter
        accept, hvor det kræves. En offentliggjort dato ændrer ikke alene eksisterende købsvilkår
        og udgør ikke samtykke til yderligere behandling af personoplysninger.
      </p>
      {/* 审校：§5 法国「statutory guarantee」（garantie légale de conformité）译为 den lovbestemte garanti；丹麦对应概念是 reklamationsret，但这里指法国法下的说明，故不用丹麦术语。链接文字 conditions en français 保留法语（链接带 lang="fr"）。 */}
      <p>
        For månedlige og årlige Pro-abonnementer, hvor fransk forbrugerret finder anvendelse, henvises til
        oplysningen om den lovbestemte garanti i afsnit 5.1 i de franske vilkår,{' '}
        <NavLink to={productPath('/terms/fr')} navigate={navigate} hrefLang="fr" lang="fr">conditions en français</NavLink>.
        Oplysningen forkorter ikke adgang, der er givet med en gavekode. Du kan kontakte Vertex Horizon Inc.
        via oplysningerne nedenfor med anmodninger om garanti vedrørende appen; procedurerne for køb og refusion, der opkræves af Apple,
        er fortsat tilgængelige som beskrevet i afsnit 4.
      </p>

      <h2>6. Kontakt og meddelelser om tredjeparter</h2>
      <p><strong>Vertex Horizon Inc.</strong></p>
      <p>
        <strong>E-mail:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Postadresse:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Telefon (virksomhed):</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        Registreret i Delaware, USA, den 17. februar 2026. Registreringsmyndighed:
        Delaware Secretary of State, Division of Corporations. Registreringsnummer i Delaware (file number): 10514361.
        Repræsenteret ved Guikai Huang, President and Chief Executive Officer (administrerende direktør).
      </p>
      <p>
        Se Indstillinger → Om &amp; juridisk → Tredjepartsmeddelelser i appen for licenser og kildeangivelser for medfølgende
        komponenter og ressourcer. Brug af disse ressourcer indebærer ikke, at deres ophavspersoner
        støtter os.
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/privacy/da')} navigate={navigate}>Privatlivspolitik</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Support</NavLink>
        </span>
      </div>
    </article>
  )
}
