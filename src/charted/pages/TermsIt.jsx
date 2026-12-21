import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：意大利语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）。
 *
 * 发布条件：当地法律审校通过、删除下方 LegalDraftNotice、routeMetadata 里本页 draft 改为 false 之后才算发布；
 * 在此之前本页只是草稿，不构成对用户的告知或合同条款。
 * 英文 Terms.jsx 是事实与义务的权威来源：英文页改动后本译本须同步重译并重新审校，不能在本页单独增删法律内容。
 * 术语：消费者法取 Codice del consumo 通行说法（diritto di recesso、garanzia legale、diritti inderogabili）；
 * App 菜单名取 App 意大利语界面，查不到的保留英文原名并加审校注释；语体为 Lei 尊称。
 */
export default function TermsIt({ navigate }) {
  return (
    <article className="c-doc" lang="it">
      <header>
        <h1>Condizioni d’uso</h1>
        <div className="c-doc-meta">
          <span><strong>Ultimo aggiornamento:</strong> 2 novembre 2026</span>
          <span><strong>Data di entrata in vigore:</strong> 1° ottobre 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/terms">Bozza tradotta automaticamente, in attesa di revisione legale e non ancora in vigore; al momento si applica la versione inglese.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Nome dell’app:</strong> Mapvoy. Il fornitore è Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="terms" current="termsIt" navigate={navigate} />
      {/* 审校：开头段——「Standard EULA」「Custom EULA」保留 Apple 的英文名，首次出现处括注意大利语说明（contratto di licenza standard per l’utente finale）；Apple 意大利语页面同样使用 EULA 一词。 */}
      <p>
        Mapvoy è fornita da <strong>Vertex Horizon Inc.</strong> Le presenti condizioni descrivono la nostra App e
        le relative modalità di acquisto e assistenza. La Sua licenza d’uso dell’App è disciplinata dalla{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noreferrer">Standard EULA</a> di Apple
        (contratto di licenza standard per l’utente finale).
        La presente pagina è un’informativa integrativa, non una licenza software separata né una Custom EULA.
        Nulla di quanto qui indicato esclude diritti o rimedi che la legge applicabile non ci consente di escludere.
      </p>
      <p>
        <strong>Nota sulle versioni:</strong> le funzioni e i controlli della privacy possono variare tra le versioni installate. Faccia riferimento alle
        informazioni relative alla versione dell’app installata e all’Informativa sulla privacy. La pubblicazione delle presenti condizioni
        non modifica il funzionamento di una versione precedente già installata né modifica retroattivamente un acquisto esistente.
      </p>

      {/* 审校：开头「English and French versions … are available」一段按任务要求照译，未改为「意大利语版本亦可获得」。本译本发布后该句是否需改写（以及意大利语版是否构成可在购买前查阅的版本、与 Codice del consumo 的语言要求关系），由法务决定。 */}
      <p>
        Le versioni in inglese e in francese della presente informativa e della nostra Informativa sulla privacy sono disponibili senza
        costi aggiuntivi. Può consultare la versione francese prima di effettuare un acquisto. Al momento dell’acquisto, l’App Store
        indica l’importo, il periodo di fatturazione, l’offerta e le condizioni della transazione Apple.
        La scelta dell’inglese non comporta la rinuncia ad alcun diritto linguistico inderogabile.
      </p>

      <h2>1. Requisiti di età e uso responsabile</h2>
      <p>
        Mapvoy è destinata a persone di almeno 13 anni. Se non ha raggiunto l’età richiesta per concludere
        un contratto o effettuare un acquisto nel luogo in cui vive, ottenga l’autorizzazione e l’assistenza di un genitore
        o tutore. Questa indicazione dell’età non costituisce una verifica dell’età né un servizio di consenso dei genitori.
        Mapvoy non è concepita come servizio per bambini. Un genitore o tutore può contattarci in merito
        alle informazioni di un minore come spiegato nella nostra Informativa sulla privacy.
      </p>
      <p>
        Utilizzi Mapvoy nel rispetto della legge e dei diritti altrui quando importa, esporta o condivide
        contenuti. L’uso e le restrizioni della licenza software sono stabiliti nella Standard EULA,
        fatte salve la legge applicabile e le licenze dei componenti di terze parti inclusi.
      </p>

      <h2>2. I Suoi contenuti e i limiti dell’App</h2>
      <p>
        Lei conserva i diritti che detiene sulle Sue foto e sugli altri contenuti. Non acquisiamo la proprietà
        dei Suoi contenuti locali per il solo fatto che utilizza Mapvoy. Mapvoy legge le date e le posizioni delle foto,
        visualizza le immagini e le analizza sul Suo dispositivo per organizzare le registrazioni dei viaggi. Non
        modifica gli originali nell’app Foto di Apple né carica la Sua libreria foto o il Suo database locale dei viaggi sui
        nostri server o su un servizio di IA nel cloud. L’app Foto di Apple può scaricare immagini di iCloud quando necessario.
        I servizi di rete supportano gli acquisti, le mappe e gli indirizzi richiesti, la configurazione dell’App e la
        condivisione tecnica come descritto nella nostra{' '}
        <NavLink to={productPath('/privacy/it')} navigate={navigate}>Informativa sulla privacy</NavLink>,
        comprese le scelte e i limiti della versione installata. Lei controlla le esportazioni e le condivisioni
        da Lei avviate. Le richieste relative ai record effettivamente detenuti da noi o trattati per nostro conto dai fornitori
        sono gestite come descritto nell’Informativa sulla privacy.
      </p>
      <p>
        I record, i luoghi rilevati, le stime delle distanze in linea d’aria, i confini sulle mappe e i testi
        generati possono essere incompleti o inesatti. Non costituiscono prova di un percorso misurato, dell’ingresso in un
        luogo o di un confine politico o giuridico. Verifichi i contenuti generati prima di condividerli.
        Mapvoy non è destinata alla navigazione, alla gestione delle emergenze, all’attraversamento di frontiere o alla determinazione
        della giurisdizione legale.
      </p>
      <p>
        Il testo generativo dei viaggi richiede iOS 26 o versioni successive e Apple Intelligence disponibile sul Suo
        dispositivo, inclusi dispositivo, lingua e area geografica supportati e modelli pronti. Quando non è disponibile,
        Mapvoy utilizza riepiloghi locali basati su schemi predefiniti. L’acquisto di Pro non attiva Apple Intelligence.
      </p>
      <p>
        La funzione Esporta dati produce record selezionati in formato JSON, CSV o GPX. Non include gli originali delle foto
        né tutte le modifiche/impostazioni e non può essere importata per ripristinare Mapvoy. Ove disponibile nella versione installata, la funzione separata Backup e
        ripristino conserva i record personali elencati in un file JSON non cifrato e
        richiede una libreria Mapvoy vuota per il ripristino; non recupera gli originali delle foto,
        tutte le preferenze né gli acquisti. Conservi i file esportati in un luogo affidabile. La rimozione dei
        record locali o dell’App non rimuove le esportazioni o i backup salvati altrove, gli originali nell’app Foto di Apple,
        i registri degli acquisti né le segnalazioni già ricevute dai fornitori.
      </p>

      <h2>3. Acquisti di Mapvoy Pro</h2>
      <p>
        I piani mensile e annuale sono abbonamenti a rinnovo automatico. La versione 1.1.1 mostra i prezzi
        restituiti dall’App Store nella valuta del Suo storefront, senza sostituirli con un prezzo fisso
        in dollari statunitensi quando il prezzo non è disponibile. La conferma d’acquisto di Apple indica
        l’importo, il periodo di fatturazione e l’offerta applicabili. Un importo annuale diviso per dodici è solo un
        termine di paragone: l’abbonamento annuale viene addebitato annualmente.
      </p>
      <p>
        I prezzi attuali del catalogo e i confronti sui risparmi possono differire dalle effettive condizioni di rinnovo
        di un abbonato esistente. Controlli le impostazioni degli abbonamenti Apple per il prossimo addebito. Le variazioni di prezzo
        seguono i requisiti di Apple in materia di preavviso e consenso per il Suo abbonamento e storefront.
      </p>
      <p>
        Una prova introduttiva gratuita è disponibile solo se StoreKit rileva che Lei ha diritto all’offerta
        mostrata. La prova non è garantita a ogni nuovo utente. Verifichi la conferma di Apple e il
        termine per l’annullamento. Apple consiglia di annullare una prova almeno 24 ore prima della scadenza
        se non desidera che si rinnovi. Al termine di un’offerta, l’abbonamento si rinnova alle condizioni indicate da Apple, salvo
        annullamento. Continuano ad applicarsi le norme sull’annullamento specifiche di ciascun paese e i diritti inderogabili.
      </p>
      {/* 审校：§3 第 4 段——「Lifetime access」「Lifetime membership」分别译为「accesso a vita」「adesione a vita」（App 意大利语界面徽标为「A vita」）；未用「abbonamento a vita」以免与「不自动续订」冲突。「gift offer codes」译为「codici offerta regalo」，请确认与 App Store 意大利语界面用语一致。 */}
      <p>
        L’accesso a vita non è offerto come piano pubblico ad acquisto diretto. I codici offerta regalo validi possono
        concedere l’accesso a vita o un altro accesso Pro, ove offerti; la conferma del riscatto determina
        l’offerta, l’eventuale addebito e la sua durata. L’adesione a vita non si rinnova di per sé.
        Il riscatto non annulla un abbonamento mensile o annuale esistente e separato.
      </p>

      <h2>4. Gestione, annullamento, ripristino o richiesta di rimborso</h2>
      {/* 审校：§4 第 1 段——英文源写「In version 1.1.1 … Settings → Profile → Your Mapvoy Pro → Manage or Cancel Subscription」。1.1.1 没有意大利语界面，当前 App 意大利语资源里也没有「Your Mapvoy Pro」「Manage or Cancel Subscription」（现行界面为「Mapvoy Pro」「Gestisci abbonamento」）；译文保留这两个英文原名加引号，Settings/Profile 用现行意大利语界面名。英文源的 1.1.1 版本号表述可能已过时，建议先改英文源再定意大利语菜单路径。iPhone 系统路径按 iOS 意大利语「Impostazioni → [nome] → Abbonamenti」。 */}
      <p>
        Nella versione 1.1.1, apra Impostazioni → Profilo → «Your Mapvoy Pro» → «Manage or Cancel Subscription»
        per aprire direttamente il pannello di gestione di Apple. Può anche aprire Impostazioni di iPhone → [il Suo
        nome] → Abbonamenti → Mapvoy e seguire le istruzioni di Apple per l’annullamento. Utilizzi
        l’Account Apple associato all’acquisto. La fine dell’accesso è indicata da Apple e può
        dipendere dall’offerta e dalla Sua area geografica. L’eliminazione di Mapvoy o la sua rimozione tramite «Rimuovi app»,
        la cancellazione dei dati locali o il riscatto di un regalo non annullano un abbonamento esistente. Consulti le{' '}
        <a href="https://support.apple.com/it-it/118428" target="_blank" rel="noreferrer">istruzioni di Apple per l’annullamento</a>.
      </p>
      <p>
        Utilizzi «Ripristina acquisti» nell’App per recuperare i diritti di accesso disponibili collegati al Suo acquisto
        Apple. Il ripristino degli acquisti non ripristina il Suo database locale dei viaggi né i file di
        backup esterni.
      </p>
      {/* 审校：§4 第 3 段——「statutory withdrawal, cancellation, refund, or other remedy」译为「diritto di recesso, di annullamento, di rimborso o altro rimedio previsto dalla legge」，withdrawal 取 Codice del consumo artt. 52 ss. 的「diritto di recesso」；cancellation 译「annullamento」（指订阅取消，非民法上的 annullamento del contratto），可能引起误读，请确认是否改为「disdetta」。 */}
      <p>
        Per un acquisto fatturato da Apple, richieda un rimborso su{' '}
        <a href="https://reportaproblem.apple.com" target="_blank" rel="noreferrer">reportaproblem.apple.com</a>.
        La procedura di rimborso di Apple non sostituisce né limita alcun diritto di recesso, di annullamento,
        di rimborso o altro rimedio previsto dalla legge di cui Lei possa disporre. Ci contatti se ha bisogno di assistenza con
        l’App o per una richiesta relativa ai diritti dei consumatori. Non garantiamo che ogni richiesta dia diritto a
        un rimborso. Consulti le{' '}
        <a href="https://support.apple.com/it-it/118223" target="_blank" rel="noreferrer">informazioni di Apple sui rimborsi</a>.
      </p>

      {/* 审校：§4「Germany and Austria — statutory withdrawal」段——照译保留（不按意大利本地化），「statutory withdrawal」译「diritto di recesso previsto dalla legge」；「valid loss of the right for immediate digital delivery」译为「legittima perdita del diritto in caso di fornitura digitale immediata」，对应德奥法律的 Erlöschen 概念，意大利法对应 Codice del consumo art. 59, lett. o)；Apple 德奥条款链接保持不变。 */}
      <p>
        <strong>Germania e Austria — diritto di recesso previsto dalla legge:</strong> per gli acquisti fatturati da Apple,
        le attuali condizioni di Apple descrivono un’opzione di recesso dalla transazione nella cronologia degli acquisti
        del Suo Account Apple. Ove si applichi un diritto di recesso, selezioni l’ordine, scelga tale opzione
        e segua i passaggi di conferma; Apple dichiara di inviare una conferma di ricezione via e-mail.
        Ciò è distinto dall’annullamento del rinnovo dell’abbonamento. I termini e le condizioni applicabili,
        compresa l’eventuale legittima perdita del diritto in caso di fornitura digitale immediata, sono spiegati nelle{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/de/terms.html" target="_blank" rel="noreferrer">condizioni tedesche</a>{' '}
        e nelle{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/at/terms.html" target="_blank" rel="noreferrer">condizioni austriache</a> di Apple.
        Ci contatti per l’assistenza sull’App o per domande sui Suoi diritti inderogabili.
      </p>

      <h2>5. Diritti inderogabili e modifiche</h2>
      {/* 审校：§5 第 1 段——「exclusive California forum」译「foro esclusivo in California」；「competent local courts」译「giudici locali competenti」。意大利消费者另有 Codice del consumo art. 66-bis 的消费者住所地法院规则，英文源未提及，按任务规则不增加，请法务判断现有表述是否足够。 */}
      <p>
        Si applicano le tutele, le garanzie e i rimedi inderogabili a favore dei consumatori. Ciò include i diritti previsti dalla
        normativa UE/del Regno Unito applicabile e dalle leggi australiane e neozelandesi a tutela dei consumatori, ove pertinenti, nonché i
        diritti previsti altrove che non possono essere legittimamente esclusi. Nulla di quanto qui indicato impone un foro esclusivo
        in California, comporta la rinuncia a tali diritti o esclude il diritto di rivolgersi ai giudici locali competenti
        o a una procedura di risoluzione delle controversie prevista dalla legge.
      </p>
      {/* 审校：§5 第 2 段——「guarantees」统一译为泛称「garanzie」，未特指 Codice del consumo 的「garanzia legale di conformità」（artt. 128 ss.、数字内容 artt. 135-octies ss.），以免把英文的泛指改成特定意大利法制度；「blanket warranty exclusion or liability cap」译「esclusione generale di garanzia / limite di responsabilità」。 */}
      <p>
        Ci impegniamo a mantenere l’App, ma non possiamo garantire che il testo generato, i dati cartografici di terzi
        o ogni funzione siano sempre disponibili o privi di errori. Restano applicabili le garanzie e gli obblighi previsti.
        Le disposizioni sulla licenza software della Standard EULA restano soggette ai relativi termini e alla legge
        locale inderogabile; la presente informativa integrativa non introduce alcuna ulteriore esclusione generale di garanzia
        né alcun limite di responsabilità.
      </p>
      <p>
        Se le condizioni o le funzioni a pagamento cambiano in modo sostanziale, forniremo un preavviso adeguato e otterremo
        il Suo accordo ove richiesto. Una data pubblicata non modifica di per sé le condizioni degli acquisti esistenti
        né costituisce consenso a ulteriori trattamenti di dati personali.
      </p>
      <p>
        Per gli abbonamenti Pro mensili e annuali a cui si applica il diritto francese dei consumatori, consulti
        l’informativa sulla garanzia legale alla sezione 5.1 delle{' '}
        <NavLink to={productPath('/terms/fr')} navigate={navigate} hrefLang="fr" lang="fr">conditions en français</NavLink>.
        L’informativa non riduce l’accesso concesso da un codice regalo. Può contattare Vertex Horizon Inc.
        tramite i recapiti indicati di seguito per le richieste di garanzia relative all’app; le procedure di acquisto e di rimborso
        fatturate da Apple restano disponibili come descritto nella sezione 4.
      </p>

      <h2>6. Contatti e note di terze parti</h2>
      <p><strong>Vertex Horizon Inc.</strong></p>
      <p>
        <strong>E-mail:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Indirizzo postale:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Telefono aziendale:</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        Costituita nel Delaware, Stati Uniti, il 17 febbraio 2026. Autorità di registrazione:
        Delaware Secretary of State, Division of Corporations. Numero di fascicolo nel Delaware (file number): 10514361.
        Rappresentata da Guikai Huang, Presidente e Amministratore delegato (President and Chief Executive Officer).
      </p>
      <p>
        Consulti Impostazioni → Info → Note di terze parti nell’App per le licenze e le attribuzioni dei componenti
        e delle risorse inclusi. L’uso di tali risorse non implica l’approvazione da parte dei rispettivi
        autori.
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/privacy/it')} navigate={navigate}>Informativa sulla privacy</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Assistenza</NavLink>
        </span>
      </div>
    </article>
  )
}
