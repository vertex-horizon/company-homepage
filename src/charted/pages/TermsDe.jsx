import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：德语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）。
 *
 * 发布条件：当地懂法律的审校者审校通过、删除下方 LegalDraftNotice、routeMetadata 里本页 draft 改为 false
 * 之后才算发布；在此之前本页只是草稿。英文 Terms.jsx 是事实与义务的权威来源，本页与之冲突时以英文为准。
 *
 * 译写口径：
 *   · 面向德国、奥地利，也服务瑞士德语用户；称呼用正式的 Sie（App 界面用 du，法律文本按惯例用 Sie）。
 *   · 撤回权段落用 BGB（Widerrufsrecht、Erlöschen des Widerrufsrechts）与奥地利 FAGG（Rücktrittsrecht）规范说法；
 *     “guarantees / warranty” 取德语消费者法的 Gewährleistung，区别于自愿的 Garantie。
 *   · 与英文页一样只是补充说明：软件许可仍由 Apple Standard EULA 规定，不新增免责、责任上限或专属法院。
 *   · 逐句翻译，不增删法律内容；不确定处以 JSX 注释「审校：」标出，供法务审校汇总。
 */
export default function TermsDe({ navigate }) {
  return (
    <article className="c-doc" lang="de">
      <header>
        <h1>Nutzungsbedingungen</h1>
        <div className="c-doc-meta">
          <span><strong>Zuletzt aktualisiert:</strong> 2. November 2026</span>
          <span><strong>Datum des Inkrafttretens:</strong> 1. Oktober 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/terms">Maschinell übersetzter Entwurf, rechtliche Prüfung ausstehend, noch nicht in Kraft; derzeit gilt die englische Fassung.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Name der App:</strong> Mapvoy. Anbieter ist die Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="terms" current="termsDe" navigate={navigate} />
      <p>
        Mapvoy wird von der <strong>Vertex Horizon Inc.</strong> bereitgestellt. Diese Bedingungen beschreiben unsere App und
        die zugehörigen Kauf- und Supportregelungen. Ihre Lizenz für die App richtet sich nach dem{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noreferrer">Standard-Endbenutzer-Lizenzvertrag (Standard EULA)</a> von Apple.
        Diese Seite ist ein ergänzender Hinweis, keine gesonderte Softwarelizenz und keine Custom EULA.
        Nichts hierin schließt Rechte oder Rechtsbehelfe aus, deren Ausschluss uns nach anwendbarem Recht nicht gestattet ist.
      </p>
      <p>
        <strong>Hinweis zu Versionen:</strong> Funktionen und Datenschutzeinstellungen können sich je nach installierter Version unterscheiden. Beachten Sie die
        Informationen für Ihre installierte App-Version und die Datenschutzerklärung. Die Veröffentlichung dieser Bedingungen ändert
        weder das Verhalten einer älteren installierten App noch rückwirkend einen bestehenden Kauf.
      </p>

      {/* 审校：本段照英文源译出，仍写「英文和法文版本可免费获取、可在购买前查看法文版」，未改成「也提供德文版」。德语版发布后此段是否改写、如何写（例如是否声明德文版可在购买前查看、是否涉及德奥的语言要求），属于法务审校项。 */}
      <p>
        Englische und französische Fassungen dieses Hinweises und unserer Datenschutzerklärung sind ohne
        zusätzliche Kosten verfügbar. Sie können die französische Fassung vor einem Kauf einsehen. Der App Store
        zeigt beim Kauf den Betrag, den Abrechnungszeitraum, das Angebot und die Transaktionsbedingungen von Apple an.
        Die Wahl der englischen Sprache bedeutet keinen Verzicht auf zwingende Sprachrechte.
      </p>

      <h2>1. Nutzungsvoraussetzungen und verantwortungsvolle Nutzung</h2>
      <p>
        Mapvoy ist für Personen ab 13 Jahren bestimmt. Wenn Sie das Alter noch nicht erreicht haben, das an Ihrem Wohnort für den Abschluss
        eines Vertrags oder für einen Kauf erforderlich ist, holen Sie die Erlaubnis und Unterstützung eines Elternteils oder einer
        erziehungsberechtigten Person ein. Diese Altersangabe ist keine Altersverifikation und kein Dienst zur Einholung der elterlichen
        Zustimmung. Mapvoy ist nicht als Dienst für Kinder konzipiert. Ein Elternteil oder eine erziehungsberechtigte Person kann sich
        wegen der Informationen eines Kindes an uns wenden, wie in unserer Datenschutzerklärung beschrieben.
      </p>
      <p>
        Nutzen Sie Mapvoy rechtmäßig und achten Sie die Rechte anderer, wenn Sie Inhalte importieren, exportieren oder
        teilen. Nutzung und Beschränkungen der Softwarelizenz sind in der Standard EULA geregelt,
        vorbehaltlich des anwendbaren Rechts und der Lizenzen enthaltener Komponenten Dritter.
      </p>

      <h2>2. Ihre Inhalte und die Grenzen der App</h2>
      <p>
        Sie behalten die Rechte, die Sie an Ihren Fotos und anderen Inhalten haben. Wir erwerben kein Eigentum
        an Ihren lokalen Inhalten, nur weil Sie Mapvoy verwenden. Mapvoy liest Aufnahmedaten und Aufnahmeorte von Fotos,
        zeigt Bilder an und analysiert sie auf Ihrem Gerät, um Reiseaufzeichnungen zu ordnen. Mapvoy verändert
        weder Ihre Originale in Apple Fotos noch lädt es Ihre Fotomediathek oder Ihre lokale Reisedatenbank auf
        unsere Server oder zu einem Cloud-KI-Dienst hoch. Apple Fotos kann iCloud-Bilder bei Bedarf herunterladen.
        Netzwerkdienste unterstützen Käufe, angeforderte Karten und Adressen, die App-Konfiguration und
        technisches Teilen, wie in unserer{' '}
        <NavLink to={productPath('/privacy/de')} navigate={navigate}>Datenschutzerklärung</NavLink>{' '}
        beschrieben, einschließlich der Wahlmöglichkeiten und Grenzen der installierten Version. Sie haben die Kontrolle über Exporte und
        das Teilen, das Sie selbst veranlassen. Anfragen zu Aufzeichnungen, die tatsächlich bei uns vorliegen oder von Anbietern für uns verarbeitet
        werden, werden wie in der Datenschutzerklärung beschrieben bearbeitet.
      </p>
      <p>
        Aufzeichnungen, erkannte Orte, geschätzte Luftlinienentfernungen, Kartengrenzen und generierte
        Texte können unvollständig oder ungenau sein. Sie sind kein Nachweis einer gemessenen Route, des Betretens eines
        Ortes oder einer politischen oder rechtlichen Grenze. Prüfen Sie generierte Inhalte, bevor Sie sie teilen.
        Mapvoy ist nicht für die Navigation, für Notfalleinsätze, für Grenzübertritte oder für die Bestimmung der
        rechtlichen Zuständigkeit vorgesehen.
      </p>
      <p>
        Generierte Reisetexte erfordern iOS 26 oder neuer sowie Apple Intelligence auf Ihrem
        Gerät, einschließlich eines unterstützten Geräts, unterstützter Sprache und Region sowie bereiter Modelle. Wenn dies nicht verfügbar ist,
        verwendet Mapvoy lokale Zusammenfassungen auf Basis von Vorlagen. Der Kauf von Pro aktiviert Apple Intelligence nicht.
      </p>
      <p>
        Der Datenexport erzeugt ausgewählte Einträge als JSON, CSV oder GPX. Er enthält weder Originalfotos
        noch alle Bearbeitungen und Einstellungen und kann nicht importiert werden, um Mapvoy wiederherzustellen. Sofern in Ihrer installierten Version verfügbar, sichert die separate Funktion „Backup &amp;
        Wiederherstellung“ die darin aufgeführten persönlichen Einträge in einer unverschlüsselten JSON-Datei und
        setzt für die Wiederherstellung eine leere Mapvoy-Mediathek voraus; sie stellt weder Originalfotos noch
        jede Einstellung oder Käufe wieder her. Bewahren Sie exportierte Dateien an einem vertrauenswürdigen Ort auf. Das Entfernen lokaler
        Einträge oder der App entfernt weder anderswo gespeicherte Exporte oder Backups noch Originale in Apple Fotos,
        Kaufaufzeichnungen oder Berichte, die Anbieter bereits erhalten haben.
      </p>

      <h2>3. Käufe von Mapvoy Pro</h2>
      <p>
        Monats- und Jahrestarife sind sich automatisch verlängernde Abonnements. Version 1.1.1 zeigt die vom
        App Store zurückgegebenen Preise in der Währung Ihrer Storefront an und setzt keinen festen
        US-Dollar-Preis ein, wenn keine Preise verfügbar sind. Die Kaufbestätigung von Apple zeigt den
        maßgeblichen Betrag, den Abrechnungszeitraum und das Angebot. Ein durch zwölf geteilter Jahresbetrag dient nur
        dem Vergleich: Das Jahresabonnement wird jährlich abgerechnet.
      </p>
      <p>
        Aktuelle Katalogpreise und Ersparnisvergleiche können von den tatsächlichen Verlängerungsbedingungen bestehender Abonnenten
        abweichen. Ihre nächste Abbuchung sehen Sie in den Abonnementeinstellungen von Apple. Preisänderungen
        richten sich nach den Benachrichtigungs- und Zustimmungsanforderungen von Apple für Ihr Abonnement und Ihre Storefront.
      </p>
      <p>
        Eine kostenlose Testphase als Einführungsangebot ist nur verfügbar, wenn StoreKit Sie als berechtigt für das
        angezeigte Angebot erkennt. Eine Testphase wird nicht jedem neuen Nutzer zugesagt. Prüfen Sie die Bestätigung von Apple und
        den Zeitpunkt, bis zu dem Sie kündigen müssen. Apple empfiehlt, eine Testphase mindestens 24 Stunden vor ihrem Ende zu kündigen,
        wenn Sie keine Verlängerung wünschen. Nach Ablauf eines Angebots verlängert sich das Abonnement zu den von Apple
        angezeigten Bedingungen, sofern es nicht gekündigt wird. Länderspezifische Kündigungsregeln und zwingende Rechte gelten
        weiterhin.
      </p>
      <p>
        Lebenslanger Zugang wird nicht als öffentlicher Tarif zum Direktkauf angeboten. Gültige Geschenk-Angebotscodes können,
        sofern angeboten, lebenslangen oder anderen Pro-Zugang gewähren; die Einlösebestätigung legt das Angebot,
        etwaige Kosten und die Dauer fest. Eine lebenslange Mitgliedschaft verlängert sich nicht selbst.
        Ihre Einlösung kündigt kein separates bestehendes Monats- oder Jahresabonnement.
      </p>

      <h2>4. Verwalten, kündigen, wiederherstellen oder Erstattung beantragen</h2>
      {/* 审校：§4 首段英文源描述的是 1.1.1 的路径 “Settings → Profile → Your Mapvoy Pro → Manage or Cancel Subscription”。1.1.1 没有德语界面，且当前 App（1.3.x）德语界面里没有这两个名称（现行路径为 Einstellungen → Mapvoy Pro → „Abo verwalten“），故 “Your Mapvoy Pro”“Manage or Cancel Subscription” 保留英文并加引号，Einstellungen / Profil 用德语界面名。英文源本身疑似过时，建议与英文页一并更新。iPhone 系统路径用 Apple 德语 iOS 的「Einstellungen → [Name] → Abonnements」。 */}
      <p>
        In Version 1.1.1 öffnen Sie Einstellungen → Profil → „Your Mapvoy Pro“ → „Manage or Cancel Subscription“,
        um direkt das Verwaltungsfenster von Apple aufzurufen. Sie können auch die iPhone-Einstellungen → Ihr
        Name → Abonnements → Mapvoy öffnen und den Kündigungsanweisungen von Apple folgen. Verwenden Sie den
        Apple Account, der mit dem Kauf verknüpft ist. Das Ende des Zugangs wird von Apple angezeigt und kann
        vom Angebot und Ihrer Region abhängen. Das Entfernen oder Auslagern von Mapvoy, das Löschen lokaler Daten
        oder das Einlösen eines Geschenks kündigt ein bestehendes Abonnement nicht. Siehe die{' '}
        <a href="https://support.apple.com/de-de/118428" target="_blank" rel="noreferrer">Kündigungsanweisungen</a> von Apple.
      </p>
      <p>
        Verwenden Sie „Käufe wiederherstellen“ in der App, um verfügbare Berechtigungen wiederherzustellen, die mit Ihrem
        Apple-Kauf verknüpft sind. Das Wiederherstellen von Käufen stellt weder Ihre lokale Reisedatenbank noch externe
        Backup-Dateien wieder her.
      </p>
      <p>
        Für einen über Apple abgerechneten Kauf beantragen Sie eine Erstattung unter{' '}
        <a href="https://reportaproblem.apple.com" target="_blank" rel="noreferrer">reportaproblem.apple.com</a>.
        Das Erstattungsverfahren von Apple ersetzt oder beschränkt weder ein gesetzliches Widerrufs- oder Kündigungsrecht
        noch einen gesetzlichen Erstattungsanspruch oder sonstigen Rechtsbehelf, der Ihnen gegebenenfalls zusteht. Kontaktieren Sie uns, wenn Sie Unterstützung bei
        der App oder bei einem verbraucherrechtlichen Anliegen benötigen. Wir garantieren nicht, dass jeder Antrag
        zu einer Erstattung berechtigt. Siehe die{' '}
        <a href="https://support.apple.com/de-de/118223" target="_blank" rel="noreferrer">Informationen zur Erstattung</a> von Apple.
      </p>

      {/* 审校：§4「Germany and Austria — statutory withdrawal」：(1) 德国用 BGB 的「Widerrufsrecht」，奥地利 FAGG § 11 称「Rücktrittsrecht」，故标题与正文写作「Widerrufsrecht (in Österreich: Rücktrittsrecht)」，只是术语并列、不增加实体内容；(2) “valid loss of the right for immediate digital delivery” 译为「wirksames vorzeitiges Erlöschen … bei sofortiger Bereitstellung digitaler Inhalte」，对应 BGB § 356 Abs. 5 / FAGG § 18 Abs. 1 Z 11；订阅也可能属于「digitale Dienstleistungen」（BGB § 356 Abs. 4），英文未区分，请确认措辞；(3) “transaction-withdrawal option” 与 “purchase history” 的德语名称应与 Apple 德/奥条款及 Apple Account 界面实际用词（如「Kaufhistorie」）一致，当前按通用说法译出，请对照 Apple 现行德语条款核定。 */}
      <p>
        <strong>Deutschland und Österreich – gesetzliches Widerrufsrecht (in Österreich: Rücktrittsrecht):</strong> Für über Apple abgerechnete Käufe
        beschreiben die aktuellen Bedingungen von Apple eine Möglichkeit, die Transaktion über die Kaufhistorie Ihres Apple Account
        zu widerrufen. Soweit ein Widerrufs- bzw. Rücktrittsrecht besteht, wählen Sie die Bestellung aus, wählen Sie diese Option
        und folgen Sie den Bestätigungsschritten; nach Angaben von Apple wird eine Eingangsbestätigung per E-Mail versandt.
        Dies ist von der Kündigung der Abonnementverlängerung zu unterscheiden. Die geltenden Fristen und Bedingungen,
        einschließlich eines etwaigen wirksamen vorzeitigen Erlöschens des Rechts bei sofortiger Bereitstellung digitaler Inhalte, sind in den{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/de/terms.html" target="_blank" rel="noreferrer">deutschen Bedingungen</a>{' '}
        und den{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/at/terms.html" target="_blank" rel="noreferrer">österreichischen Bedingungen</a> von Apple erläutert.
        Kontaktieren Sie uns für Support zur App oder bei Fragen zu Ihren zwingenden Rechten.
      </p>

      <h2>5. Zwingende Rechte und Änderungen</h2>
      {/* 审校：§5 “guarantees” / “warranty” 译为德语消费者法的「Gewährleistung」（法定瑕疵担保），没有用「Garantie」（自愿担保，BGB § 443）；澳新消费者法的 “consumer guarantees” 与法国 “garantie légale” 也按法定担保理解。请确认。 */}
      <p>
        Zwingende Verbraucherschutzvorschriften, Gewährleistungsrechte und Rechtsbehelfe gelten. Dazu gehören Rechte nach
        anwendbarem Recht der EU bzw. des Vereinigten Königreichs sowie gegebenenfalls nach dem australischen und neuseeländischen Verbraucherrecht
        und Rechte an anderen Orten, die nicht rechtmäßig ausgeschlossen werden können. Nichts hierin legt einen ausschließlichen
        Gerichtsstand in Kalifornien fest, verzichtet auf diese Rechte oder schließt das Recht aus, die zuständigen örtlichen Gerichte
        oder ein gesetzliches Streitbeilegungsverfahren in Anspruch zu nehmen.
      </p>
      <p>
        Wir sind bestrebt, die App zu pflegen, können aber nicht zusichern, dass generierte Texte, Kartendaten Dritter
        oder jede Funktion stets verfügbar oder fehlerfrei sind. Geltende Gewährleistungen und Pflichten
        bestehen weiterhin. Bestimmungen der Softwarelizenz in der Standard EULA unterliegen weiterhin deren Bedingungen
        und dem zwingenden örtlichen Recht; dieser ergänzende Hinweis begründet keinen zusätzlichen pauschalen Gewährleistungsausschluss
        und keine Haftungshöchstgrenze.
      </p>
      <p>
        Wenn sich Bedingungen oder kostenpflichtige Funktionen wesentlich ändern, werden wir Sie angemessen informieren und, soweit erforderlich,
        Ihre Zustimmung einholen. Ein veröffentlichtes Datum allein ändert keine bestehenden Kaufbedingungen
        und stellt keine Einwilligung in eine zusätzliche Verarbeitung personenbezogener Daten dar.
      </p>
      <p>
        Für monatliche und jährliche Pro-Abonnements, auf die französisches Verbraucherrecht anwendbar ist, siehe den
        Hinweis zur gesetzlichen Gewährleistung in Abschnitt 5.1 der{' '}
        <NavLink to={productPath('/terms/fr')} navigate={navigate} hrefLang="fr" lang="fr">conditions en français</NavLink>.
        Der Hinweis verkürzt keinen durch einen Geschenkcode gewährten Zugang. Für app-bezogene Gewährleistungsanfragen können Sie die Vertex Horizon Inc.
        über die unten angegebenen Kontaktdaten erreichen; die Verfahren für über Apple abgerechnete Käufe und Erstattungen
        stehen weiterhin wie in Abschnitt 4 beschrieben zur Verfügung.
      </p>

      <h2>6. Kontakt und Hinweise zu Drittanbietern</h2>
      <p><strong>Vertex Horizon Inc.</strong></p>
      <p>
        <strong>E-Mail:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Postanschrift:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Telefon (geschäftlich):</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        Eingetragen in Delaware, Vereinigte Staaten, am 17. Februar 2026. Registerbehörde:
        Delaware Secretary of State, Division of Corporations. Registernummer in Delaware (File Number): 10514361.
        Vertreten durch Guikai Huang, President und Chief Executive Officer.
      </p>
      {/* 审校：§6 英文源写 “Settings → About → Third-Party Notices”；当前 App 德语界面的实际路径是 Einstellungen → „Info & Rechtliches“（About & Legal，位于「Hilfe & Info」分组）→ „Hinweise zu Drittanbietern“，故用实际界面名「Info & Rechtliches」。若审校要求严格对应英文 “About”，可改为「Info」。 */}
      <p>
        Unter Einstellungen → Info &amp; Rechtliches → Hinweise zu Drittanbietern finden Sie in der App die Lizenzen und Quellenangaben
        der enthaltenen Komponenten und Ressourcen. Die Nutzung dieser Ressourcen bedeutet nicht, dass deren Urheber
        sie befürworten.
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/privacy/de')} navigate={navigate}>Datenschutzerklärung</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Support</NavLink>
        </span>
      </div>
    </article>
  )
}
