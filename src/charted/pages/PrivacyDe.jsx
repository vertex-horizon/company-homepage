import OptionalTransferDetails from './OptionalTransferDetails.jsx'
import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：德语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）；2026-12-20 按英文源修订同步：§4.2 EU/EEA、英国传输依据，条款版本号与菜单路径，Apple Account。
 *
 * 发布条件：当地懂法律的审校者审校通过、删除下方 LegalDraftNotice、routeMetadata 里本页 draft 改为 false
 * 之后才算发布；在此之前本页只是草稿。英文 Privacy.jsx 是事实与义务的权威来源，本页与之冲突时以英文为准。
 *
 * 译写口径：
 *   · 面向德国、奥地利，也服务瑞士德语用户；称呼用正式的 Sie（App 界面用 du，法律文本按惯例用 Sie）。
 *   · GDPR 术语取 DSGVO 德语官方文本用语（Verantwortlicher、Auftragsverarbeiter、berechtigtes Interesse、
 *     Einwilligung、Widerruf、Einschränkung der Verarbeitung、Datenübertragbarkeit、Aufsichtsbehörde 等）。
 *   · App 菜单名取 1.3.x 德语界面实际文案（Einstellungen、Datenschutz & Sicherheit、Datenverwaltung 等）。
 *   · 逐句翻译，不增删法律内容；不确定处以 JSX 注释「审校：」标出，供法务审校汇总。
 */
export default function PrivacyDe({ navigate }) {
  return (
    <article className="c-doc" lang="de">
      <header>
        <h1>Datenschutzerklärung</h1>
        <div className="c-doc-meta">
          <span><strong>Zuletzt aktualisiert:</strong> 20. Dezember 2026</span>
          <span><strong>Datum des Inkrafttretens:</strong> 1. Oktober 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/privacy">Maschinell übersetzter Entwurf, rechtliche Prüfung ausstehend, noch nicht in Kraft; derzeit gilt die englische Fassung.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Name der App:</strong> Mapvoy. Anbieter ist die Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="privacy" current="privacyDe" navigate={navigate} />

      <p>
        Mapvoy wird von der <strong>Vertex Horizon Inc.</strong> („wir“, „uns“, „unser“) entwickelt.
        Diese Datenschutzerklärung erläutert, welche Daten Mapvoy erhebt, wie sie verwendet werden
        und welche Wahlmöglichkeiten Sie haben.
      </p>
      <p>
        <strong>Hinweis zu Versionen:</strong> Je nach installierter Version können sich die Datenschutzeinstellungen und die Standardeinstellungen für das Teilen unterscheiden.
        Die folgenden Hinweise zum Verhalten unterscheiden zwischen der älteren Version 1.1 und den Versionen, die das Datenschutz-Update enthalten.
        Prüfen Sie Ihre installierte App-Version und Ihre Einstellungen zum Teilen. Eine Aktualisierung dieses Hinweises ändert
        nicht das Verhalten einer älteren installierten App.
      </p>

      <div className="c-doc-summary">
        <strong>Kurzfassung:</strong> Mapvoy ist eine App, bei der Datenschutz an erster Stelle steht.
        Wir betreiben kein Backend, das Ihre Fotomediathek oder Ihre lokale Reisedatenbank speichert, und halten
        keine Kopien davon auf entfernten Servern vor. Apple-Dienste
        verarbeiten Karten- und Adressanfragen. Wir nutzen Apple und RevenueCat für Käufe, Firebase und
        Sentry für Diagnosen sowie für eine optionale Nutzungsanalyse. Diese Dienste erhalten technische
        Kennungen und die unten beschriebenen Informationen. Wir erhalten weder Ihren Apple Account noch Ihre Zahlungsdaten.
      </div>

      <h2>1. Auf dem Gerät verarbeitete Informationen</h2>
      <p>
        Wenn Sie Mapvoy verwenden, liest die App die folgenden Daten von Ihrem Gerät.{' '}
        <strong>Ihre Fotomediathek und Ihre Reisedatenbank werden lokal gespeichert</strong>:
      </p>

      <h3>1.1 Metadaten der Fotomediathek</h3>
      <ul>
        <li><strong>Was:</strong> GPS-Koordinaten (Breiten- und Längengrad), Zeitstempel und Kamerainformationen, die in Ihre Fotos eingebettet sind (EXIF-Metadaten).</li>
        <li><strong>Warum:</strong> Um Ihre Fotos auf dem Globus darzustellen und Ihre Reisen automatisch zu erkennen.</li>
        <li><strong>Speicherung und Anfragen:</strong> Foto-Metadaten werden in der lokalen Datenbank von Mapvoy gespeichert. Wenn Sie Ortsdetails oder Karten anfordern, können die Geokodierungs- und Kartendienste von Apple die Koordinaten oder den Kartenausschnitt erhalten, die zur Beantwortung der Anfrage erforderlich sind.</li>
        <li><strong>Wie lange:</strong> Bis Sie lokale Einträge löschen oder die App entfernen. Beim Auslagern der App bleiben deren Dokumente und Daten erhalten. Das Entfernen der App löscht weder die Originale in Apple Fotos noch Exporte, die Sie an anderer Stelle gespeichert haben, noch Kopien in Geräte- oder Systembackups; diese verwalten Sie gesondert über Apple oder den von Ihnen gewählten Speicheranbieter.</li>
        <li><strong>Bilddaten:</strong> Mapvoy greift über PhotoKit von Apple auf Fotos zu, um sie anzuzeigen, lokal nach Motiv und Qualität zu analysieren und Highlights zu erstellen. Apple Fotos kann iCloud-Fotos bei Bedarf herunterladen. Bei eingeschränktem Zugriff stehen der App nur die freigegebenen Fotos zur Verfügung. Wir laden Ihre Fotomediathek nicht auf unsere Server hoch. Sie haben die Kontrolle über jeden Export und jedes Teilen, das Sie selbst veranlassen.</li>
      </ul>

      <h3>1.2 Gerätestandort</h3>
      <ul>
        <li><strong>Was:</strong> Ihr aktueller Standort, wenn Sie Standortfunktionen nutzen, etwa die Anzeige Ihrer Position auf der Karte. Er kann genau sein, wenn Sie in iOS „Genauer Standort“ aktivieren; andernfalls stellt iOS einen ungefähren Standort bereit.</li>
        <li><strong>Warum:</strong> Um Ihre aktuelle Position auf dem Globus anzuzeigen.</li>
        <li><strong>Verarbeitung:</strong> Die App verwendet den Standort lokal; die Karten- und Geokodierungsdienste von Apple können eine Standort- oder Kartenausschnittsanfrage verarbeiten, wenn Sie diese Funktionen nutzen.</li>
        <li><strong>Berechtigung:</strong> Mapvoy fordert ausschließlich die Berechtigung „Beim Verwenden der App“ an. Wir fordern weder „Immer“ noch einen Standortzugriff im Hintergrund an. Sie können die Standortberechtigung und ihre Genauigkeit in den iOS-Einstellungen ändern.</li>
      </ul>

      <h3>1.3 Mikrofon &amp; Spracherkennung (optional)</h3>
      <ul>
        <li><strong>Was:</strong> Spracheingabe für die Reisesuche.</li>
        <li><strong>Warum:</strong> Um Ihre gesprochenen Anfragen in eine Suche umzuwandeln.</li>
        <li><strong>Verarbeitung und Versionsgrenze:</strong> Die ältere Version 1.1 nutzt die Spracherkennung von Apple, ohne eine Erkennung auf dem Gerät vorauszusetzen; Apple kann Ihre Audiodaten auf seinen Servern verarbeiten. In Versionen mit dem Datenschutz-Update setzt die Sprachsuche voraus, dass Apple die Erkennung auf dem Gerät für die aktuelle Sprache unterstützt, und verarbeitet die Audiodaten lokal. Ist sie nicht verfügbar, verwenden Sie die Suche per Tastatur; die App weicht nicht auf eine serverseitige Erkennung aus. Für den Sprachdienst von Apple gelten dessen Datenschutzbestimmungen.</li>
        <li><strong>Berechtigung:</strong> Wird nur angefordert, wenn Sie auf die Mikrofontaste tippen.</li>
      </ul>

      <h3>1.4 KI-generierte Inhalte (Apple Foundation Models)</h3>
      <ul>
        <li><strong>Was:</strong> Sofern verfügbar, nutzt Mapvoy die Foundation Models von Apple auf dem Gerät, um aus lokalen Reiseinformationen Reiseerzählungen zu erzeugen.</li>
        <li><strong>Warum:</strong> Um eine poetische Zusammenfassung jeder Reise zu verfassen.</li>
        <li><strong>Wo die Daten bleiben:</strong> Diese Generierung läuft auf Ihrem Gerät. Mapvoy sendet weder Ihre Prompts noch Ihre Fotos oder Ihre Reisedatenbank an einen Cloud-KI-Dienst. Sie können generierte Texte oder exportierte Inhalte mit anderen Apps teilen.</li>
        <li><strong>Verfügbarkeit:</strong> Generierte Texte erfordern iOS 26 oder neuer, ein unterstütztes Gerät sowie Apple Intelligence, die für Ihre Sprache und Region verfügbar ist und deren Modelle bereit sind. Andernfalls verwendet Mapvoy lokale Zusammenfassungen auf Basis von Vorlagen. Pro aktiviert Apple Intelligence nicht.</li>
      </ul>

      <h2>2. Informationen, die das Gerät verlassen (begrenzt)</h2>

      <h3>2.1 Absturz- und Fehlerdiagnose (Firebase Crashlytics und Sentry)</h3>
      <ul>
        <li><strong>Was:</strong> Absturzprotokolle, nicht schwerwiegende Fehler, Hänger der App, App- und Betriebssystemversionen, Geräteinformationen, Installationskennungen sowie technischer Kontext wie der aktuelle Bildschirm und Diagnosedaten zu Netzwerkanfragen.</li>
        <li><strong>Warum:</strong> Um Fehler zu diagnostizieren und die Zuverlässigkeit zu verbessern. Berichte können einer Installation oder einem Gerät zugeordnet werden.</li>
        <li><strong>Steuerung:</strong> In der älteren Version 1.1 ist die Absturzberichterstattung standardmäßig aktiviert, vorbehaltlich Ihrer gespeicherten Einstellung. In Versionen mit dem Datenschutz-Update ist die Absturzberichterstattung in der App-Store-Version standardmäßig deaktiviert, und das Teilen setzt voraus, dass Sie es ausdrücklich aktivieren (Opt-in). Sie können „Absturzberichte teilen“ unter Einstellungen → Datenschutz &amp; Sicherheit ändern. Das Deaktivieren beendet das entsprechende künftige Teilen; bereits empfangene Berichte werden dadurch nicht gelöscht.</li>
        <li><strong>Verhalten nach dem Datenschutz-Update:</strong> Eine ältere, standardmäßig aktivierte Einstellung wird nicht als Einwilligung behandelt. Firebase wird mit deaktivierter Analyse- und Absturzerfassung initialisiert; die Erfassung wird durch die jeweilige ausdrückliche Entscheidung zum Teilen und die Bereinigung ausstehender Daten gesteuert. Die Initialisierung des SDK ist keine Zusicherung, dass keinerlei Datenverkehr zu dem Dienst entsteht. Lokale Diagnoseeinträge werden nicht automatisch hochgeladen, nur weil sie auf Ihrem Gerät vorhanden sind.</li>
        <li><strong>Bilder:</strong> Session Replay ist in der App-Store-Version deaktiviert. Mapvoy hängt diesen Berichten keine Bilder aus der Fotomediathek an.</li>
        <li><strong>Anbieter:</strong> <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase</a> und <a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Sentry</a>.</li>
      </ul>

      <h3>2.2 Leistungsdiagnose</h3>
      <ul>
        <li><strong>Was:</strong> Start- und Vorgangsdauern, Netzwerklatenz, Ressourcennutzung sowie Geräte- und App-Informationen. Version 1.1 kann Firebase Performance verwenden, einschließlich einer ungefähren geografischen Segmentierung anhand der IP-Adresse der Verbindung. In Versionen mit dem Datenschutz-Update sind die automatische Erfassung und die Instrumentierung von Firebase Performance dauerhaft deaktiviert.</li>
        <li><strong>Anbieter:</strong> Version 1.1 kann Firebase Performance und stichprobenartige Leistungs-Traces von Sentry verwenden. In Versionen mit dem Datenschutz-Update sind das automatische und das von der App erzeugte Leistungs-Tracing von Sentry sowie Session Replay deaktiviert. Diagnosedaten von Apple MetricKit und lokale Leistungsaufzeichnungen werden auf dem Gerät verarbeitet; ausgewählte technische Leistungszusammenfassungen werden über den optionalen Analysekanal übermittelt.</li>
        <li><strong>Steuerung:</strong> Nutzungsanalyse und das Teilen von Leistungsdaten sind in der älteren App-Store-Version 1.1 und in Versionen mit dem Datenschutz-Update standardmäßig deaktiviert, vorbehaltlich ausdrücklich gespeicherter Einstellungen. Sie können „Nutzungsanalyse teilen“ unter Einstellungen → Datenschutz &amp; Sicherheit ändern. Das Deaktivieren beendet das entsprechende künftige Teilen und verwirft ausstehende App-Ereignisse; es löscht weder Daten, die ein Anbieter bereits erhalten hat, noch ruft es bereits zugestellte Anfragen zurück.</li>
      </ul>

      <h3>2.3 Nutzungsanalyse (Firebase Analytics)</h3>
      <ul>
        <li><strong>Was:</strong> Interaktionen mit Funktionen, Ereignisse zum Onboarding und zu Abonnements, Kaufereignisse, App-Einstellungen, App-Instanz- und Gerätekennungen sowie ein aus der Netzwerkverbindung abgeleiteter ungefährer Standort. Diese Ereignisse enthalten weder Bilder aus der Fotomediathek noch die genauen GPS-Felder, aus denen Ihre Reisedatenbank erstellt wird.</li>
        <li><strong>Warum:</strong> Um die Nutzung der Funktionen zu verstehen und die App zu verbessern. Ereignisse können derselben App-Installation oder demselben Gerät zugeordnet werden.</li>
        <li><strong>Steuerung:</strong> In der App-Store-Version standardmäßig deaktiviert; ändern Sie „Nutzungsanalyse teilen“ unter Einstellungen → Datenschutz &amp; Sicherheit.</li>
      </ul>

      <h3>2.4 Käufe (Apple und RevenueCat)</h3>
      <ul>
        <li><strong>Was:</strong> Apple wickelt Zahlungen ab. RevenueCat erhält den Kauf- und Transaktionsverlauf und den Abonnementstatus sowie eine zufällig generierte, dauerhafte App-Nutzer-ID, die auch als App-Account-Token von StoreKit verwendet wird. Version 1.1 sendet außerdem Abonnentenattribute zu Build-Variante, grober Region und Diagnosekohorte; in Versionen mit dem Datenschutz-Update entfallen diese von Mapvoy definierten Abonnentenattribute. Die SDKs von RevenueCat und Apple können weiterhin gewöhnliche App-, Geräte-, Storefront-/Länder- und Verbindungsinformationen erhalten, die für den Betrieb ihrer Dienste erforderlich sind.</li>
        <li><strong>Warum:</strong> Kaufvalidierung, Wiederherstellung von Käufen, Abonnementverwaltung und Abonnementanalyse.</li>
        <li><strong>Steuerung:</strong> Die Kaufdienste arbeiten unabhängig vom Schalter für die optionale Nutzungsanalyse. Wir erhalten weder Ihren Apple Account noch Ihre Zahlungskartendaten oder Ihre Rechnungsadresse.</li>
      </ul>

      <p>
        In Versionen vor dem Update zur bedarfsgesteuerten Kaufsynchronisierung werden die Kaufdienste beim
        Start von Mapvoy initialisiert. RevenueCat kann dann die dauerhafte
        App-Nutzer-ID sowie technische Informationen über die App, das Gerät und die Verbindung erhalten, auch wenn Sie
        Mapvoy Pro nicht gekauft haben. In Versionen mit diesem Update prüft StoreKit lokale Kaufberechtigungen (Entitlements),
        und RevenueCat wird initialisiert, wenn eine verifizierte Transaktion erfasst wird oder Sie Käufe ausdrücklich
        wiederherstellen. Dies kann auch beim Start geschehen, wenn eine nicht abgeschlossene, verifizierte Transaktion zugestellt wird.
        Diese Dienste arbeiten unabhängig von der optionalen Nutzungsanalyse und senden weder Ihre Fotomediathek
        noch Ihre lokale Reisedatenbank an RevenueCat.
      </p>

      <h3>2.5 App-Konfiguration (Firebase Remote Config)</h3>
      <p>
        Firebase Remote Config erhält Informationen zu App, Betriebssystem, Sprache, Land/Region und Installation,
        um Funktionseinstellungen und Experimente bereitzustellen. In der älteren Version 1.1
        können Konfigurationsanfragen auch dann erfolgen, wenn die optionale Analyse deaktiviert ist. In Versionen mit dem Datenschutz-Update setzen der
        Abruf aus der Ferne und Live-Aktualisierungen der Konfiguration eine Einwilligung in die Nutzungsanalyse voraus. Die Bereinigung ausstehender Daten und die aktuelle Einwilligung steuern die Erfassung;
        die Initialisierung selbst ist keine Zusicherung, dass keinerlei Datenverkehr zum SDK-Dienst entsteht. Ist die Nutzungsanalyse deaktiviert oder die Einwilligung widerrufen, verwendet die App lokale bzw. standardmäßige
        Funktionseinstellungen und beendet neue Abrufe und Live-Aktualisierungen. Bereits laufende Anfragen können den Anbieter noch erreichen; nach dem Widerruf empfangene Ergebnisse werden ignoriert. Fotomediathek und Reisedatenbank sind nicht enthalten.
      </p>

      <h3>2.6 Öffentliche Kartenressourcen und Support</h3>
      <p>
        Mapvoy lädt öffentliche Gelände- und Bilddateien aus dem Speicher von Backblaze B2 in den
        Vereinigten Staaten (US East) herunter. Bei diesen Anfragen werden
        Ihre IP-Adresse, die angeforderte Ressource und gewöhnliche Verbindungsinformationen gegenüber dem Hosting-Anbieter
        offengelegt. Das Herunterladen einer Kartendatei lädt weder Ihre Fotomediathek noch Ihre lokale Reisedatenbank hoch.
        Wenn Sie uns eine E-Mail senden, erhalten wir Ihre E-Mail-Adresse, Ihre Nachricht und alle Anhänge, die Sie mitsenden;
        bitte senden Sie nur, was zur Bearbeitung Ihres Anliegens erforderlich ist.
      </p>
      <p>
        Unsere Unternehmens- und Produktwebsites werden auf GitHub Pages gehostet, das aus Sicherheitsgründen die IP-Adressen
        der Besucher protokolliert. Nachrichten an unsere Support-E-Mail-Adresse werden über die
        E-Mail-Dienste von Google zugestellt. Diese Anbieter können Dienstinformationen in den Vereinigten Staaten und
        anderen Ländern verarbeiten, in denen sie tätig sind; der Standort unserer Kontaktperson bestimmt nicht
        jeden Verarbeitungsort.
      </p>

      <h2>3. Informationen, die wir nicht erheben</h2>
      <p>Wir erheben nicht:</p>
      <ul>
        <li>Ihren Namen, Ihre E-Mail-Adresse oder Telefonnummer für die Nutzung der App; wenn Sie den Support per E-Mail kontaktieren, erhalten wir die Adresse und die Informationen, die Sie uns senden</li>
        <li>Ein Benutzerkonto (Mapvoy erfordert keine Anmeldung)</li>
        <li>Ihre Kontakte oder Daten aus sozialen Netzwerken</li>
        <li>Ihren Browserverlauf oder andere von Ihnen genutzte Apps</li>
        <li>Ihre Fotomediathek auf unseren Servern (Fotos werden lokal abgerufen und verarbeitet)</li>
        <li>Kennungen für App- oder websiteübergreifendes Tracking (IDFA)</li>
        <li>Ihren genauen Standort fortlaufend im Hintergrund</li>
      </ul>

      <h2>4. Dienste Dritter</h2>
      {/* 审校：§4 “purposes … we determine” 按 DSGVO Art. 4 Nr. 7 的说法译为「über die … Zwecke entscheiden」（与 Verantwortlicher 的定义一致），“processors” 译为 DSGVO 术语 Auftragsverarbeiter。请确认此译法不比英文多出法律含义。 */}
      <p>
        Mapvoy nutzt die unten aufgeführten Dienste. Für personenbezogene Daten, über deren Zwecke und Verarbeitung wir
        entscheiden, bleiben wir verantwortlich, einschließlich Anfragen zu Auftragsverarbeitern, die in unserem Auftrag tätig sind. Einige Anbieter, etwa
        Apple bei Zahlungen und seinen Kontodiensten, entscheiden auch selbst über die Zwecke ihrer Verarbeitung;
        ihre Richtlinien erläutern diese Verarbeitung. Die Nennung eines Anbieters überträgt nicht unsere Verantwortlichkeiten
        und schränkt Ihre Rechte nicht ein.
      </p>

      <table>
        <thead>
          <tr>
            <th>Dienst</th>
            <th>Zweck</th>
            <th>Datenschutzerklärung</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Apple App Store</strong></td>
            <td>Vertrieb, In-App-Käufe</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Datenschutz bei Apple</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Crashlytics</strong></td>
            <td>Absturzberichte (siehe §2.1)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Datenschutz bei Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Analytics</strong></td>
            <td>Nutzungs- und Kaufanalyse (siehe §2.3)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Datenschutz bei Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Performance und Remote Config</strong></td>
            <td>Leistungsdiagnose und App-Konfiguration (siehe §2.2 und §2.5)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Datenschutz bei Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Sentry</strong></td>
            <td>Absturz-, Fehler- und Leistungsdiagnose</td>
            <td><a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Datenschutz bei Sentry</a></td>
          </tr>
          <tr>
            <td><strong>RevenueCat</strong></td>
            <td>Kauf- und Abonnementverwaltung sowie -analyse</td>
            <td><a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noreferrer">Datenschutz bei RevenueCat</a></td>
          </tr>
          <tr>
            <td><strong>Apple Karten und Geokodierung</strong></td>
            <td>Karten- und Adressanfragen</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Datenschutz bei Apple</a></td>
          </tr>
          <tr>
            <td><strong>Backblaze B2</strong></td>
            <td>Downloads öffentlicher Gelände- und Bilddaten (siehe §2.6)</td>
            <td><a href="https://www.backblaze.com/company/policy/privacy" target="_blank" rel="noreferrer">Datenschutz bei Backblaze</a></td>
          </tr>
          <tr>
            <td><strong>GitHub Pages</strong></td>
            <td>Website-Hosting und Sicherheitsprotokolle (siehe §2.6)</td>
            <td><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noreferrer">Datenschutz bei GitHub</a></td>
          </tr>
          <tr>
            <td><strong>E-Mail-Dienste von Google</strong></td>
            <td>Zustellung der Support-Korrespondenz (siehe §2.6)</td>
            <td><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Datenschutz bei Google</a></td>
          </tr>
          <tr>
            <td><strong>Apple MetricKit</strong></td>
            <td>Leistungsmetriken (siehe §2.2)</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Datenschutz bei Apple</a></td>
          </tr>
        </tbody>
      </table>

      <h3>4.1 Zwecke und Rechtsgrundlagen</h3>
      <p>
        Soweit das Datenschutzrecht der EU oder des Vereinigten Königreichs anwendbar ist, gelten für die von uns festgelegten
        Zwecke die folgenden Rechtsgrundlagen. Eine iOS-Berechtigung steuert den Zugriff auf das Gerät; sie ersetzt weder
        die Rechtsgrundlage noch die oben beschriebenen gesonderten Entscheidungen zum Teilen.
      </p>
      <ul>
        <li><strong>Angeforderte App-Funktionen:</strong> Die Verarbeitung lokaler Foto- und Reisedaten, angeforderter Karten und ausgewählter Exporte ist für die Erfüllung unseres Vertrags mit Ihnen erforderlich, um die von Ihnen angeforderten Funktionen bereitzustellen.</li>
        <li><strong>Käufe und Wiederherstellung:</strong> Transaktionskennungen und Informationen zu Kaufberechtigungen werden zur Erfüllung unseres Vertrags verarbeitet, um Pro bereitzustellen oder wiederherzustellen. Aufzeichnungen, die nach anwendbarem Buchführungs- oder sonstigem Recht erforderlich sind, werden zur Erfüllung dieser rechtlichen Verpflichtungen verarbeitet. Apple legt die Rechtsgrundlagen für seine eigene Zahlungs- und Kontoverarbeitung selbst fest.</li>
        <li><strong>Optionale Analyse, Teilen von Leistungsdaten und Konfigurationsexperimente in Versionen mit dem Datenschutz-Update:</strong> Ihre Einwilligung. Sie können sie in den Einstellungen widerrufen, ohne lokale Kernfunktionen zu verlieren; durch den Widerruf wird die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung nicht berührt.</li>
        <li><strong>Teilen von Absturz- und Fehlerdaten:</strong> Versionen mit dem Datenschutz-Update stützen sich auf Ihre ausdrückliche Einwilligung. Version 1.1 nutzt eine standardmäßig aktivierte Einstellung mit Abwahlmöglichkeit (Opt-out), gestützt auf unser berechtigtes Interesse, Fehler zu diagnostizieren und die Zuverlässigkeit der App zu gewährleisten; Sie können widersprechen und die Einstellung deaktivieren. Diese ältere Standardeinstellung wird nicht als Einwilligung bezeichnet.</li>
        <li><strong>Ältere Konfiguration und Sicherheit:</strong> Die Konfiguration in Version 1.1 stützt sich auf unser berechtigtes Interesse an der Bereitstellung von Funktionseinstellungen. Der Schutz der App und die Bekämpfung von Missbrauch beruhen auf unseren berechtigten Interessen, abgewogen gegen Ihre Rechte. In Versionen mit dem Datenschutz-Update sind Remote-Konfiguration und Experimente optional und beruhen, wie oben angegeben, auf Einwilligung; wir stufen sie nicht als für die Nutzung der App erforderlich ein.</li>
        {/* 审校：§4.1「Support」末句 “handle legal claims” 译为 DSGVO Art. 17 Abs. 3 lit. e 的规范说法「Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen」；若审校认为范围比英文宽，可改为直译「Bearbeitung von Rechtsansprüchen」。 */}
        <li><strong>Support:</strong> Die Beantwortung Ihrer Anfrage zur App oder zum Abonnement ist erforderlich, um Sie im Rahmen unseres Vertrags zu unterstützen; sonstige Korrespondenz beruht auf unserem berechtigten Interesse an der Beantwortung von Fragen. Wir bewahren Aufzeichnungen auf, soweit dies zur Erfüllung rechtlicher Verpflichtungen oder zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich ist.</li>
      </ul>

      <h3>4.2 Verarbeitungsorte und Garantien für Übermittlungen</h3>
      <p>
        Die Vertex Horizon Inc. hat ihren Sitz in den Vereinigten Staaten. Unsere Kontaktstelle für Datenschutz und Support befindet sich in
        den Vereinigten Staaten; E-Mail-Anbieter können Nachrichten in anderen Ländern verarbeiten.
        Die RevenueCat, Inc. erbringt unsere Kauf- und Berechtigungsdienste in
        den Vereinigten Staaten. Ihre Fotomediathek und Ihre lokale Reisedatenbank werden im Rahmen dieser Dienste weder an uns noch an
        RevenueCat hochgeladen.
      </p>
      <p>
        Wenn die Sentry-Diagnose aktiviert ist, werden Berichte in den Vereinigten Staaten gespeichert. Mit Sentry verbundene
        Unternehmen für Dienst und technischen Support können relevante Informationen auch in Österreich,
        Kanada und den Niederlanden verarbeiten. Die Functional Software, Inc., die unter dem Namen Sentry auftritt, nimmt derzeit
        für erfasste Verarbeitungen in den USA am <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Swiss–U.S. Data Privacy Framework</a> (Datenschutzrahmen Schweiz–USA) teil.
        Unsere Auftragsverarbeitungsvereinbarung mit Sentry enthält an das Schweizer Recht angepasste Standardvertragsklauseln
        als Rückfalllösung, wenn dieser Rahmen eine Übermittlung nicht abdeckt.
      </p>
      <p>
        Erfasste Übermittlungen aus der Schweiz an die{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> in den Vereinigten Staaten stützen sich auf das Swiss–U.S. Data Privacy Framework.
        Übermittlungen aus der Schweiz an die Backblaze, Inc. und die RevenueCat, Inc., die Beschränkungen unterliegen, sind durch die
        Standardvertragsklauseln der Europäischen Kommission mit Schweizer Anpassungen abgesichert, die in den{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">Auftragsverarbeitungszusatz von Backblaze</a> bzw. in den{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">Auftragsverarbeitungszusatz von RevenueCat</a> aufgenommen sind.
        Diese Regelungen bedeuten weder, dass jeder Verarbeitungsort durch den US-Rahmen abgedeckt ist,
        noch dass die Vertex Horizon Inc. selbst zertifiziert ist.
      </p>
      {/* 审校：§4.2 EU/EEA、英国到美国传输段为 2026-12-20 英文源新增，机翻待审。 */}
      <p>
        Soweit das Datenschutzrecht der EU/des EWR oder des Vereinigten Königreichs anwendbar ist, werden Übermittlungen
        an Empfänger in den Vereinigten Staaten durch die folgenden Garantien abgesichert. Erfasste Übermittlungen an die{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> (für Firebase, Google Analytics und den E-Mail-Dienst von Google Workspace, über den unsere Support-Korrespondenz zugestellt wird) und an die{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Functional Software, Inc. (Sentry)</a> stützen sich auf das
        EU–U.S. Data Privacy Framework (Datenschutzrahmen EU–USA) und, für Daten aus dem Vereinigten Königreich, auf dessen
        UK Extension (Erweiterung für das Vereinigte Königreich). Die mit uns vereinbarten Datenverarbeitungsbedingungen dieser
        Anbieter enthalten die Standardvertragsklauseln der Europäischen Kommission, für Daten aus dem Vereinigten Königreich
        ergänzt um den Zusatz des Vereinigten Königreichs für internationale Datenübermittlungen (UK International Data Transfer
        Addendum), als Rückfalllösung, wenn dieser Rahmen eine Übermittlung nicht abdeckt.
        Übermittlungen an die Backblaze, Inc. für das Herunterladen öffentlicher Kartendateien unterliegen den
        Standardvertragsklauseln der Europäischen Kommission, für Daten aus dem Vereinigten Königreich geändert durch den
        UK-Zusatz (UK Addendum), gemäß dem{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">Auftragsverarbeitungszusatz von Backblaze</a>. Die RevenueCat, Inc. nimmt nicht an diesem Rahmen teil; Übermittlungen aus der EU/dem EWR
        an RevenueCat unterliegen den Standardvertragsklauseln der Europäischen Kommission und Übermittlungen aus dem Vereinigten
        Königreich dem UK-Zusatz (UK Addendum) zu diesen Klauseln, die in den{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">Auftragsverarbeitungszusatz von RevenueCat</a> aufgenommen sind.
        Laut der{' '}
        <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Datenschutzrichtlinie von Apple</a> ist für personenbezogene Daten von Personen im EWR, im Vereinigten Königreich und
        in der Schweiz die Apple Distribution International Limited in Irland verantwortlich, und die internationalen
        Übermittlungen von Apple unterliegen Standardvertragsklauseln. Diese Regelungen bedeuten nicht, dass die Vertex Horizon Inc.
        selbst nach dem Data Privacy Framework zertifiziert ist. Ihre Fotomediathek, Ihre lokale Reisedatenbank und die Verarbeitung
        durch Foundation Models auf dem Gerät sind nicht Teil dieser Übermittlungen.
      </p>
      <p>
        Google-Dienste umfassen die Google LLC in den Vereinigten Staaten und können eine Verarbeitung in anderen
        Ländern oder Gebieten einschließen. Google veröffentlicht dienstspezifische Informationen zu den{' '}
        <a href="https://business.safety.google/adssubprocessors/" target="_blank" rel="noreferrer">Standorten der Analytics-Anbieter</a>, den{' '}
        <a href="https://firebase.google.com/support/privacy#data_storage_and_processing_locations" target="_blank" rel="noreferrer">weltweiten Verarbeitungsorten von Firebase</a> und{' '}
        <a href="https://firebase.google.com/terms/subprocessors" target="_blank" rel="noreferrer">Support-Anbietern</a> sowie zu den{' '}
        <a href="https://workspace.google.com/terms/subprocessors/" target="_blank" rel="noreferrer">Verarbeitungs- und Supportländern von Workspace</a>.
        Diese beschreiben mögliche Dienststandorte; Ihre Daten werden nicht notwendigerweise an jedem
        aufgeführten Ort verarbeitet. Die Unternehmensstandorte der Analytics-Anbieter sind keine festen Datenspeicherorte.
        Die anderen in dieser Erklärung beschriebenen Ressourcen- und Website-Anbieter können Verbindungsinformationen
        ebenfalls außerhalb Ihres Landes verarbeiten.
        Sie können uns kontaktieren, um die für Ihre Informationen maßgeblichen dienstspezifischen Verarbeitungsorte und Garantien
        zu erfahren, und, soweit verfügbar, eine Kopie der anwendbaren Garantien anfordern, vorbehaltlich
        erforderlicher Schwärzungen zum Schutz der Informationen anderer Personen und vertraulicher Bedingungen.
      </p>

      <h3>4.3 Speicherdauer</h3>
      <ul>
        <li><strong>Lokale Inhalte:</strong> Gespeichert, bis Sie die betreffenden lokalen Daten löschen oder die App entfernen; für gesonderte Exporte, Gerätebackups und das Auslagern gilt das in §1.1 Beschriebene. Zwischengespeicherte Bilder können früher entfernt werden.</li>
        <li><strong>Diagnose und Analyse:</strong> Die Speicherdauer hängt von den eingesetzten Anbietereinstellungen und von der Zeit ab, die zur Untersuchung von Fehlern oder zur Auswertung der jeweiligen Funktionsnutzung erforderlich ist. Wir löschen oder anonymisieren Einträge, sobald sie für diese Zwecke nicht mehr benötigt werden, es sei denn, eine rechtliche Verpflichtung oder ein anhängiger Rechtsanspruch erfordert die Aufbewahrung. Das Deaktivieren des Teilens beendet das entsprechende künftige Teilen; es ist kein Antrag auf Löschung früherer Einträge.</li>
        <li><strong>Einstellungen von Google Analytics:</strong> Mit Stand vom 1. Oktober 2026 ist die Aufbewahrung von Nutzer- und Ereignisdaten auf 14 Monate eingestellt. Die Frist für Nutzerdaten beginnt bei neuer Aktivität von vorn, sodass Daten, die einer aktiven Nutzerkennung zugeordnet sind, länger erhalten bleiben können. Diese Einstellung begrenzt die meisten Standard-Aggregatberichte und unabhängige Kopien in anderen Diensten nicht. <a href="https://support.google.com/analytics/answer/7667196?hl=en" target="_blank" rel="noreferrer">Google erläutert diese Grenzen</a>. Eine Änderung einer Einstellung zum Teilen löscht diese früheren Einträge nicht von selbst.</li>
        <li><strong>Kaufaufzeichnungen:</strong> Werden aufbewahrt, soweit dies erforderlich ist, um Berechtigungen bereitzustellen und wiederherzustellen sowie Erstattungen oder Streitigkeiten zu bearbeiten, und für etwaige gesetzliche Aufbewahrungsfristen. Die Aufbewahrung von Apples eigenen Zahlungsaufzeichnungen legt Apple fest.</li>
        <li><strong>Support:</strong> Wird aufbewahrt, solange Ihre Anfrage und etwaige erforderliche Nachbearbeitung erledigt werden, und danach gelöscht, wenn sie nicht mehr benötigt wird, ausgenommen Aufzeichnungen, die für rechtliche Verpflichtungen oder Ansprüche erforderlich sind.</li>
      </ul>
      <p>
        Wir sagen keine einheitliche Speicherdauer für alle Anbietersysteme zu. Kontaktieren Sie uns, um die
        aktuellen Einstellungen zu erfahren oder die Löschung von Einträgen zu beantragen, die Sie betreffen. Kopien in Backup-Systemen
        der Anbieter können erhalten bleiben, bis die regulären Löschzyklen dieser Systeme abgeschlossen sind; gesetzliche
        Ausnahmen von der Löschung erläutern wir, wenn sie Ihre Anfrage betreffen.
      </p>

      <OptionalTransferDetails language="de" />

      <h2>5. In-App-Käufe (Mapvoy Pro)</h2>
      <p>
        Mapvoy bietet Abonnementprodukte an („Mapvoy Pro“). Abonnementtransaktionen werden von Apple abgewickelt.
        RevenueCat verarbeitet den Transaktionsverlauf, den Abonnementstatus und die in §2.4 beschriebenen App-Kennungen.
        Wir sehen weder Ihren Apple Account noch Ihre Zahlungsmethode oder Ihre Rechnungsadresse.
      </p>
      <p>So verwalten oder kündigen Sie Ihr Abonnement:</p>
      <ol>
        <li>Öffnen Sie die App „Einstellungen“ auf Ihrem iPhone</li>
        <li>Tippen Sie oben auf Ihren Namen</li>
        <li>Tippen Sie auf <strong>Abonnements</strong></li>
        <li>Wählen Sie Mapvoy aus</li>
      </ol>
      <p>
        Für Erstattungen gilt das Verfahren von Apple, ohne zwingende Verbraucherrechte einzuschränken.
        Siehe <a href="https://support.apple.com/de-de/HT202039" target="_blank" rel="noreferrer">Abonnements bei Apple</a>.
      </p>

      <h2>6. Datenschutz bei Kindern</h2>
      <p>
        Mapvoy richtet sich nicht an Kinder unter 13 Jahren. Wenn Sie glauben, dass ein Kind uns personenbezogene
        Daten bereitgestellt hat, kontaktieren Sie uns bitte, damit wir den Fall prüfen und das Anliegen bearbeiten können.
      </p>
      <p>
        Örtliche Vorschriften können ein höheres Alter festlegen, ab dem man eigenständig in optionales Teilen von Daten einwilligen kann.
        In Versionen mit der regionalen Bestätigung zum Teilen werden Sie beim Aktivieren der Nutzungsanalyse oder der
        Absturzberichte gebeten zu bestätigen, dass Sie nach den an Ihrem Wohnort geltenden Vorschriften selbst einwilligen
        können. Wenn Sie dies nicht bestätigen können, lassen Sie dieses Teilen deaktiviert; lokale Kernfunktionen bleiben verfügbar.
        Die Erklärung speichert auf Ihrem Gerät nur ihre Hinweisversion und den Zeitpunkt. Sie erfasst weder
        Ihr Geburtsdatum noch Ihr Land, wird nicht an einen Analysedienst gesendet und ist kein überprüfter Nachweis des Alters
        oder der elterlichen Zustimmung. Eine ältere gespeicherte Einstellung zum Teilen wird nicht als neue Erklärung behandelt.
      </p>
      {/* 审校：§6 各国自主同意年龄照英文源译出。需核实：丹麦依 Databeskyttelsesloven § 6 Abs. 2 设定的年龄据我们所知为 13 岁而非英文所写的 15 岁；请法务连同英文源一起确认，德译不单独改动。德国 16、奥地利 14（DSG § 4 Abs. 4）与英文一致。 */}
      <p>
        Für dieses optionale Teilen liegt das Alter, ab dem Sie selbst einwilligen können, in Schweden, Finnland und Portugal bei 13,
        in Österreich und Italien bei 14, in Dänemark und Tschechien bei 15 und in Deutschland und den Niederlanden bei 16 Jahren. Unterhalb dieses Alters lassen Sie das optionale Teilen deaktiviert.
        Diese Altersgrenzen erhöhen nicht das Alter für die Nutzung der lokalen Funktionen von Mapvoy. Sie können das Teilen
        jederzeit deaktivieren; die Altersgrenzen hindern Sie nicht daran, uns zu kontaktieren, um eine Einwilligung zu widerrufen
        oder Fragen zu Ihren Datenschutzrechten zu stellen.
      </p>

      <h2>7. Ihre Rechte</h2>
      <p>
        Sie können lokale App-Daten und Einstellungen zum Teilen auf Ihrem Gerät verwalten. Bei Fragen oder Anträgen
        zu Informationen, die wir verarbeiten oder die Anbieter für uns verarbeiten, kontaktieren Sie uns unter der unten angegebenen Adresse.
        Je nach anwendbarem Recht können Sie Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung oder
        Datenübertragbarkeit verlangen, einer auf berechtigten Interessen beruhenden Verarbeitung widersprechen und Ihre Einwilligung widerrufen, ohne dass
        die Rechtmäßigkeit der früheren Verarbeitung berührt wird. Diese Rechte unterliegen gesetzlichen Grenzen, die wir Ihnen erläutern,
        falls sie greifen. Wir treffen keine ausschließlich auf einer automatisierten Verarbeitung beruhenden Entscheidungen über Sie,
        die Ihnen gegenüber rechtliche Wirkung entfalten oder Sie in ähnlicher Weise erheblich beeinträchtigen.
      </p>
      {/* 审校：§7 “Data Controls” 取 App 德语设置页的行名 „Datenverwaltung“（SettingsView 实际文案）；该页导航标题为 „Daten“，帮助文案另有 „Datenkontrolle“，App 内三处不一致，建议 App 审校时统一后再回改本页。 */}
      <ul>
        <li><strong>Lokale Daten:</strong> Ihre gespeicherten Reisen sind in Mapvoy verfügbar. Wir halten keine entfernte Kopie Ihrer Fotomediathek oder Reisedatenbank vor und können diese lokalen Einträge nicht von einem Server löschen. Verwalten Sie sie auf Ihrem Gerät mit den unten beschriebenen Steuerelementen.</li>
        <li><strong>Löschung:</strong> Verwenden Sie Einstellungen → Datenverwaltung für die lokalen Steuerelemente oder entfernen Sie die App. Beim Auslagern bleiben die Daten erhalten. Keine dieser Maßnahmen löscht Fotos, externe Exporte oder Backups, Apple-Abonnements, Kaufaufzeichnungen oder Diagnosedaten, die Anbieter bereits erhalten haben. Anträge an uns betreffen nur Aufzeichnungen, die tatsächlich bei uns vorliegen oder die Anbieter für uns verarbeiten, etwa Support-Korrespondenz, Kaufaufzeichnungen oder Diagnosedaten. Wir bearbeiten sie entsprechend den anwendbaren Rechten und Aufbewahrungspflichten; wir teilen Ihnen mit, wenn keine passende Aufzeichnung vorliegt oder eine gesetzliche Aufbewahrungspflicht besteht. Anfragen zu Apple Account und Zahlungen können Sie auch an Apple richten.</li>
        <li><strong>Export:</strong> Einstellungen → Datenverwaltung → Daten exportieren bietet ausgewählte Daten als JSON, CSV oder GPX. Diese Dateien sind kein vollständiges, wiederherstellbares Backup und enthalten weder Originalfotodateien noch alle Bearbeitungen und Einstellungen. In Versionen mit dem Datenschutz-Update sichert die separate Funktion „Backup &amp; Wiederherstellung“ die von ihr unterstützten personenbezogenen Einträge; sie kopiert weder Originaldateien aus Fotos noch jede Einstellung.</li>
        <li><strong>Steuerung des Teilens:</strong> Einstellungen → Datenschutz &amp; Sicherheit → Nutzungsanalyse teilen / Absturzberichte teilen. Das Deaktivieren beendet das entsprechende Teilen; zuvor empfangene Berichte werden dadurch nicht gelöscht.</li>
      </ul>
      {/* 审校：§7 EU/UK 段 “without undue delay and ordinarily within one calendar month” 中 “without undue delay” 取 DSGVO Art. 12 Abs. 3 德语文本的「unverzüglich」；“ordinarily” 直译为「in der Regel」，而 DSGVO 原文是「in jedem Fall … innerhalb eines Monats」（仅可依法延长），请确认保留 “ordinarily” 的弱化说法是否可接受。 */}
      <p>
        Auf Anträge zur Ausübung von Rechten nach dem Recht der EU oder des Vereinigten Königreichs antworten wir unverzüglich und in der Regel innerhalb eines
        Kalendermonats. Soweit das Gesetz wegen der Komplexität oder der Anzahl von Anträgen eine Verlängerung zulässt, können wir die Frist
        um höchstens zwei weitere Monate verlängern und teilen Ihnen die Gründe innerhalb des ersten Monats mit. Wir können
        verhältnismäßige Informationen anfordern, um Ihre Identität zu überprüfen oder die betreffenden Installationsdatensätze
        zu ermitteln. Bitte senden Sie uns nicht Ihre Fotomediathek oder Ihren vollständigen Standortverlauf per E-Mail, nur um einen Antrag zu stellen.
      </p>
      {/* 审校：§7 加拿大段末句 “You may contact us in English or French” 照译；德语页读者据此不能期待德语答复。是否补充「也可用德语联系」属于服务承诺变更，交由用户与法务决定，德译不擅自添加。 */}
      <p>
        Auf Anträge auf Auskunft und Berichtigung aus Kanada antworten wir innerhalb der Frist, die das
        anwendbare Bundes- oder Provinzrecht vorschreibt, in der Regel 30 Tage. Auf Anträge auf Auskunft und Berichtigung
        aus Québec antworten wir schriftlich innerhalb von 30 Tagen. Wir begründen jede Ablehnung und erläutern das verfügbare
        Überprüfungsverfahren. Eine Verlängerung gilt nur, soweit das maßgebliche Gesetz sie zulässt und wir
        die erforderliche Mitteilung machen. Sie können uns auf Englisch oder Französisch kontaktieren.
      </p>
      {/* 审校：§7 与 §10 的 “privacy officer” 没有译为「Datenschutzbeauftragter」，因该词在德奥是 DSGVO Art. 37 ff. / BDSG § 38 下正式任命的法定角色，直接使用会暗示公司已任命 DPO；改用「die bei uns für den Datenschutz zuständige Person (Privacy Officer)」。若公司确已依法任命 DPO，可改回。 */}
      <p>
        Um eine Datenschutzbeschwerde einzureichen, auch aus Québec, senden Sie der bei uns für den Datenschutz zuständigen Person (Privacy Officer) eine E-Mail an die
        unten angegebene Adresse und beschreiben Sie Ihr Anliegen. Wir prüfen die Beschwerde angemessen, halten Sie über den
        Fortgang auf dem Laufenden und teilen Ihnen das Ergebnis unverzüglich mit. Bei Datenschutzbeschwerden aus dem Vereinigten Königreich
        bestätigen wir den Eingang innerhalb von 30 Tagen. Ein besonderes Formular oder ein kostenpflichtiger Dienst ist nicht erforderlich.
      </p>
      {/* 审校：§7 监管机构段照英文源只列 ICO、爱尔兰 DPC、CNIL、CNPD、IDPC、瑞士 FDPIC 与加拿大机构，未列德国（BfDI / Landesdatenschutzbehörden）或奥地利（Datenschutzbehörde）机构；德译不添加。FDPIC 用其德语官方简称 EDÖB；链接按规则保持 edoeb.admin.ch/en（另有 /de 版本）。 */}
      <p>
        Sie können sich bei Ihrer örtlichen Datenschutzaufsichtsbehörde beschweren oder einen gerichtlichen Rechtsbehelf einlegen. Im Vereinigten Königreich
        wenden Sie sich an das <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">Information Commissioner&apos;s Office</a>;
        in Irland an die <a href="https://www.dataprotection.ie/en/individuals/exercising-your-rights/complaints-handling-investigations-and-enforcement-individuals" target="_blank" rel="noreferrer">Data Protection Commission</a>.
        Sie können sich auch an die <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer">CNIL (Frankreich)</a>,{' '}
        <a href="https://cnpd.public.lu/en/particuliers/faire-valoir/formulaire-plainte.html" target="_blank" rel="noreferrer">CNPD (Luxemburg)</a>,{' '}
        <a href="https://idpc.org.mt/for-individuals/" target="_blank" rel="noreferrer">IDPC (Malta)</a>,{' '}
        <a href="https://www.edoeb.admin.ch/en" target="_blank" rel="noreferrer">EDÖB (Schweiz)</a> oder die zuständige kanadische Bundes- oder Provinzbehörde wenden.
        Sie müssen nicht auf diese Rechte verzichten, um sich zuerst an uns zu wenden.
      </p>
      <p>
        Bei Fragen: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <p>
        Bei Anträgen auf Auskunft oder Berichtigung nach dem neuseeländischen Privacy Act treffen wir unsere Entscheidung und teilen sie Ihnen
        so bald wie vernünftigerweise möglich und innerhalb von 20 Arbeitstagen mit, sofern keine rechtmäßige
        Verlängerung gilt. Wenn wir diese Frist verlängern, teilen wir Ihnen dies innerhalb dieser 20 Arbeitstage mit,
        erläutern den Grund und die neue Frist und informieren Sie darüber, wie Sie sich beim{' '}
        <a href="https://www.privacy.org.nz/your-rights/making-a-complaint/" target="_blank" rel="noreferrer">New Zealand Privacy Commissioner</a> (neuseeländische Datenschutzbehörde) beschweren können.
      </p>
      <h2>8. Datensicherheit</h2>
      <ul>
        <li>Ihre Fotos, Standorte und Reisedaten werden auf Ihrem Gerät gespeichert und durch die Sandbox-Isolierung von iOS geschützt.</li>
        <li>Jeglicher Netzwerkverkehr, den Mapvoy erzeugt, verwendet HTTPS/TLS.</li>
        <li>Wir beschränken das Teilen außerhalb des Geräts auf die oben beschriebenen Zwecke. Keine Speicher- oder Übertragungsmethode ist risikofrei. Schützen Sie Ihr Gerät, Ihre Backups und exportierte Standortaufzeichnungen und prüfen Sie vor dem Teilen das Ziel.</li>
      </ul>

      <h2>9. Änderungen dieser Datenschutzerklärung</h2>
      <p>
        Wir können diese Datenschutzerklärung aktualisieren. Das Datum „Zuletzt aktualisiert“ oben gibt die jüngste Änderung an.
        Wesentliche Änderungen werden über einen Hinweis in der App mitgeteilt.
      </p>

      <h2>10. Kontakt</h2>
      <p>
        Die bei uns für den Datenschutz zuständige Person bearbeitet Fragen und Anträge zum Datenschutz, auch solche aus
        Singapur. Sie erreichen sie unter <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      <p>
        <strong>E-Mail:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Verantwortlicher:</strong> Vertex Horizon Inc.<br />
        <strong>Postanschrift:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Telefon (geschäftlich):</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        Eingetragen in Delaware, Vereinigte Staaten, am 17. Februar 2026. Registerbehörde:
        Delaware Secretary of State, Division of Corporations. Registernummer in Delaware (File Number): 10514361.
        Vertreten durch Guikai Huang, President und Chief Executive Officer.
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/terms/de')} navigate={navigate}>Nutzungsbedingungen</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Support</NavLink>
        </span>
      </div>
    </article>
  )
}
