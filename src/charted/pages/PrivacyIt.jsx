import OptionalTransferDetails from './OptionalTransferDetails.jsx'
import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：意大利语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）；2026-12-20 按英文源修订同步：§4.2 EU/EEA、英国传输依据，条款版本号与菜单路径，Apple Account。
 *
 * 发布条件：当地法律审校通过、删除下方 LegalDraftNotice、routeMetadata 里本页 draft 改为 false 之后才算发布；
 * 在此之前本页只是草稿，不构成对用户的告知。
 * 英文 Privacy.jsx 是事实与义务的权威来源：英文页改动后本译本须同步重译并重新审校，不能在本页单独增删法律内容。
 * 术语：GDPR 用语取意大利语官方版 RGPD（titolare del trattamento、responsabile del trattamento、interessato、
 * legittimo interesse、consenso、base giuridica）；App 菜单名取 App 意大利语界面；语体为 Lei 尊称。
 */
export default function PrivacyIt({ navigate }) {
  return (
    <article className="c-doc" lang="it">
      <header>
        <h1>Informativa sulla privacy</h1>
        <div className="c-doc-meta">
          <span><strong>Ultimo aggiornamento:</strong> 20 dicembre 2026</span>
          <span><strong>Data di entrata in vigore:</strong> 1° ottobre 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/privacy">Bozza tradotta automaticamente, in attesa di revisione legale e non ancora in vigore; al momento si applica la versione inglese.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Nome dell’app:</strong> Mapvoy. Il fornitore è Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="privacy" current="privacyIt" navigate={navigate} />

      {/* 审校：全文语体——按任务要求用 Lei 尊称（Suo/Sua/Le/La 大写），而 App 意大利语界面用 tu（如「Puoi rivedere…」）；请确认法务页保持 Lei 还是与 App 统一为 tu。 */}
      <p>
        Mapvoy è sviluppata da <strong>Vertex Horizon Inc.</strong> («noi», «ci», «nostro»).
        La presente Informativa sulla privacy spiega quali dati raccoglie Mapvoy, come vengono utilizzati
        e quali scelte Lei ha a disposizione.
      </p>
      <p>
        <strong>Nota sulle versioni:</strong> versioni installate diverse possono avere controlli della privacy e impostazioni di condivisione predefinite diverse.
        Le indicazioni sul funzionamento riportate di seguito distinguono la versione precedente 1.1 dalle versioni che contengono l’aggiornamento sulla privacy.
        Verifichi la versione dell’app installata e le impostazioni di condivisione. L’aggiornamento della presente informativa non modifica il
        funzionamento di una versione precedente già installata.
      </p>

      <div className="c-doc-summary">
        <strong>In breve:</strong> Mapvoy è un’app che mette la privacy al primo posto.
        Non gestiamo un backend che conservi la Sua libreria foto o il Suo database locale dei viaggi e non
        ne deteniamo copie remote. I servizi Apple
        trattano le richieste di mappe e indirizzi. Utilizziamo Apple e RevenueCat per gli acquisti, Firebase e
        Sentry per la diagnostica, nonché l’analisi di utilizzo facoltativa. Questi servizi ricevono identificativi
        tecnici e le informazioni descritte di seguito. Non riceviamo il Suo Account Apple né i Suoi dati di pagamento.
      </div>

      <h2>1. Informazioni trattate sul dispositivo</h2>
      <p>
        Quando utilizza Mapvoy, l’app legge i seguenti dati dal Suo dispositivo.{' '}
        <strong>La Sua libreria foto e il Suo database dei viaggi sono archiviati localmente</strong>:
      </p>

      <h3>1.1 Metadati della libreria foto</h3>
      <ul>
        <li><strong>Cosa:</strong> coordinate GPS (latitudine/longitudine), data e ora e informazioni sulla fotocamera incorporate nelle foto (metadati EXIF).</li>
        <li><strong>Perché:</strong> per collocare le foto sul globo e rilevare automaticamente i viaggi.</li>
        <li><strong>Archiviazione e richieste:</strong> i metadati delle foto sono archiviati nel database locale di Mapvoy. Quando richiede dettagli su un luogo o mappe, i servizi di geocodifica e di mappe di Apple possono ricevere le coordinate o l’area della mappa necessarie per rispondere alla richiesta.</li>
        {/* 审校：§1.1 / §4.3 / §7——英文 offloading 对应 iOS 意大利语「Rimuovi app」（保留文稿与数据），removing 对应「Elimina app」；两者在意大利语里字面接近，译文以引号标出系统按钮名区分，请确认表述不会让用户误以为「Rimuovi app」会删除数据。 */}
        <li><strong>Per quanto tempo:</strong> finché non elimina i record locali o non elimina l’App. La rimozione dell’App tramite la funzione «Rimuovi app» di iOS (offload) ne conserva i documenti e i dati. L’eliminazione dell’App non cancella gli originali nell’app Foto di Apple, le esportazioni salvate altrove né le copie nei backup del dispositivo o di sistema; li gestisca separatamente tramite Apple o il fornitore di archiviazione da Lei scelto.</li>
        <li><strong>Dati delle immagini:</strong> Mapvoy accede alle foto tramite PhotoKit di Apple per la consultazione, l’analisi locale di scene e qualità e i momenti salienti. L’app Foto di Apple può scaricare foto di iCloud quando necessario. L’accesso limitato restringe le foto disponibili per l’App. Non carichiamo la Sua libreria foto sui nostri server. Lei controlla ogni esportazione o condivisione da Lei avviata.</li>
      </ul>

      <h3>1.2 Posizione del dispositivo</h3>
      <ul>
        <li><strong>Cosa:</strong> la Sua posizione attuale quando utilizza funzioni di localizzazione, come la visualizzazione della Sua posizione sulla mappa. Può essere esatta se attiva «Posizione esatta» in iOS; altrimenti iOS fornisce una posizione approssimativa.</li>
        <li><strong>Perché:</strong> per mostrare la Sua posizione attuale sul globo.</li>
        <li><strong>Trattamento:</strong> l’app utilizza la posizione localmente; i servizi di mappe e di geocodifica di Apple possono trattare una richiesta di posizione o di area della mappa quando utilizza tali funzioni.</li>
        <li><strong>Autorizzazione:</strong> Mapvoy richiede solo l’autorizzazione «Mentre usi l’app». Non richiediamo l’autorizzazione «Sempre» né la localizzazione in background. Può modificare l’autorizzazione e la precisione della posizione nelle Impostazioni di iOS.</li>
      </ul>

      <h3>1.3 Microfono e riconoscimento vocale (facoltativo)</h3>
      <ul>
        <li><strong>Cosa:</strong> input vocale per la ricerca dei viaggi.</li>
        <li><strong>Perché:</strong> per convertire le Sue richieste vocali in ricerche.</li>
        <li><strong>Trattamento e differenze tra versioni:</strong> la versione precedente 1.1 utilizza il riconoscimento vocale di Apple senza richiedere il riconoscimento sul dispositivo; Apple può trattare l’audio sui propri server. Nelle versioni che contengono l’aggiornamento sulla privacy, la ricerca vocale richiede il supporto di Apple per il riconoscimento sul dispositivo nella lingua corrente e tratta l’audio localmente. Se non è disponibile, utilizzi la ricerca da tastiera; l’App non ricorre al riconoscimento su server. Al servizio vocale di Apple si applicano le condizioni sulla privacy di Apple.</li>
        <li><strong>Autorizzazione:</strong> richiesta solo se tocca il pulsante del microfono.</li>
      </ul>

      <h3>1.4 Contenuti generati dall’IA (Apple Foundation Models)</h3>
      <ul>
        <li><strong>Cosa:</strong> ove disponibili, Mapvoy utilizza i Foundation Models di Apple sul dispositivo per generare racconti dei viaggi a partire dalle informazioni locali sui viaggi.</li>
        <li><strong>Perché:</strong> per scrivere un riepilogo poetico di ogni viaggio.</li>
        <li><strong>Dove restano i dati:</strong> questa generazione avviene sul Suo dispositivo. Mapvoy non invia i Suoi prompt, le Sue foto o il Suo database dei viaggi a un servizio di IA nel cloud. Può scegliere di condividere il testo generato o i contenuti esportati con altre app.</li>
        <li><strong>Disponibilità:</strong> il testo generativo richiede iOS 26 o versioni successive, un dispositivo supportato e Apple Intelligence disponibile per la Sua lingua e area geografica, con i modelli pronti. In caso contrario, Mapvoy utilizza riepiloghi locali basati su schemi predefiniti. Pro non attiva Apple Intelligence.</li>
      </ul>

      <h2>2. Informazioni inviate al di fuori del dispositivo (limitate)</h2>

      <h3>2.1 Diagnostica di arresti anomali ed errori (Firebase Crashlytics e Sentry)</h3>
      <ul>
        <li><strong>Cosa:</strong> tracce degli arresti anomali (crash), errori non bloccanti, blocchi dell’app, versioni dell’app e del sistema operativo, informazioni sul dispositivo, identificativi di installazione e contesto tecnico come la schermata corrente e la diagnostica delle richieste di rete.</li>
        <li><strong>Perché:</strong> per diagnosticare i malfunzionamenti e migliorare l’affidabilità. Le segnalazioni possono essere associate a un’installazione o a un dispositivo.</li>
        {/* 审校：§2.1——英文「explicit opt-in」译为「adesione esplicita (opt-in)」而非「consenso esplicito」，以免在本节扩大或改变 §4.1 已写明的法律依据（§4.1 才明确为 consenso）；请确认两处是否需要统一。 */}
        <li><strong>Controllo:</strong> nella versione precedente 1.1 la segnalazione degli arresti anomali è attiva per impostazione predefinita, salvo la preferenza da Lei salvata. Nelle versioni che contengono l’aggiornamento sulla privacy, nella versione App Store la segnalazione degli arresti anomali è disattivata per impostazione predefinita e la condivisione richiede la Sua adesione esplicita (opt-in). Può modificare «Condividi segnalazioni dei crash» in Impostazioni → Privacy e sicurezza. La disattivazione interrompe la condivisione futura corrispondente; non cancella le segnalazioni già ricevute.</li>
        <li><strong>Comportamento con l’aggiornamento sulla privacy:</strong> una precedente impostazione attiva per impostazione predefinita non è considerata consenso. Firebase viene inizializzato con la raccolta di dati di analisi e di arresti anomali disattivata; la raccolta è governata dalla rispettiva scelta esplicita di condivisione e dalla pulizia dei dati in sospeso. L’inizializzazione dell’SDK non costituisce una garanzia di assenza totale di traffico verso il servizio. I record diagnostici locali non vengono caricati automaticamente per il solo fatto di trovarsi sul Suo dispositivo.</li>
        <li><strong>Immagini:</strong> Session Replay è disattivato nella versione App Store. Mapvoy non allega immagini della libreria foto a queste segnalazioni.</li>
        <li><strong>Fornitori:</strong> <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase</a> e <a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Sentry</a>.</li>
      </ul>

      <h3>2.2 Diagnostica delle prestazioni</h3>
      <ul>
        <li><strong>Cosa:</strong> tempi di avvio e delle operazioni, latenza di rete, uso delle risorse e informazioni sul dispositivo e sull’app. La versione 1.1 può utilizzare Firebase Performance, inclusa una segmentazione geografica approssimativa basata sull’indirizzo IP della connessione. Nelle versioni che contengono l’aggiornamento sulla privacy, la raccolta automatica e la strumentazione di Firebase Performance sono disattivate in modo permanente.</li>
        <li><strong>Fornitori:</strong> la versione 1.1 può utilizzare Firebase Performance e tracce delle prestazioni campionate di Sentry. Nelle versioni che contengono l’aggiornamento sulla privacy, il tracciamento delle prestazioni di Sentry, sia automatico sia creato dall’app, e Session Replay sono disattivati. La diagnostica di Apple MetricKit e i record locali sulle prestazioni sono trattati sul dispositivo; alcuni riepiloghi tecnici selezionati sulle prestazioni utilizzano il canale di analisi facoltativo.</li>
        <li><strong>Controllo:</strong> l’analisi di utilizzo e la condivisione delle prestazioni sono disattivate per impostazione predefinita nella versione App Store precedente 1.1 e nelle versioni che contengono l’aggiornamento sulla privacy, salvo preferenze esplicite salvate. Può modificare «Condividi analisi di utilizzo» in Impostazioni → Privacy e sicurezza. La disattivazione interrompe la corrispondente condivisione futura ed elimina gli eventi dell’app in sospeso; non cancella i dati già ricevuti da un fornitore né richiama le richieste già recapitate.</li>
      </ul>

      <h3>2.3 Analisi di utilizzo (Firebase Analytics)</h3>
      <ul>
        <li><strong>Cosa:</strong> interazioni con le funzioni, eventi di onboarding e di abbonamento, eventi di acquisto, preferenze dell’app, identificativi dell’istanza dell’app e del dispositivo e posizione approssimativa ricavata dalla connessione di rete. Questi eventi non includono immagini della libreria foto né i campi GPS precisi utilizzati per costruire il Suo database dei viaggi.</li>
        <li><strong>Perché:</strong> per capire come vengono utilizzate le funzioni e migliorare l’app. Gli eventi possono essere associati alla stessa installazione dell’app o allo stesso dispositivo.</li>
        <li><strong>Controllo:</strong> disattivata per impostazione predefinita nella versione App Store; modifichi «Condividi analisi di utilizzo» in Impostazioni → Privacy e sicurezza.</li>
      </ul>

      <h3>2.4 Acquisti (Apple e RevenueCat)</h3>
      <ul>
        <li><strong>Cosa:</strong> Apple elabora i pagamenti. RevenueCat riceve la cronologia degli acquisti/delle transazioni e lo stato dell’abbonamento, nonché un ID utente dell’app persistente generato casualmente, utilizzato anche come app account token di StoreKit. La versione 1.1 invia inoltre attributi dell’abbonato relativi alla variante di build, all’area geografica generica e alla coorte diagnostica; le versioni che contengono l’aggiornamento sulla privacy rimuovono questi attributi dell’abbonato definiti da Mapvoy. RevenueCat e gli SDK di Apple possono comunque ricevere le normali informazioni sull’app, sul dispositivo, sullo storefront/paese e sulla connessione necessarie al funzionamento dei loro servizi.</li>
        <li><strong>Perché:</strong> convalida degli acquisti, ripristino degli acquisti, gestione degli abbonamenti e analisi degli abbonamenti.</li>
        <li><strong>Controllo:</strong> i servizi di acquisto funzionano separatamente dall’interruttore facoltativo dell’analisi di utilizzo. Non riceviamo il Suo Account Apple, i dati della Sua carta di pagamento né il Suo indirizzo di fatturazione.</li>
      </ul>

      <p>
        Nelle versioni precedenti all’aggiornamento della sincronizzazione degli acquisti su richiesta, i servizi di acquisto vengono
        inizializzati all’avvio di Mapvoy. RevenueCat può quindi ricevere l’ID utente dell’app persistente
        e informazioni tecniche sull’app, sul dispositivo e sulla connessione, anche se Lei non ha
        acquistato Mapvoy Pro. Nelle versioni che contengono tale aggiornamento, StoreKit verifica localmente i diritti di accesso
        e RevenueCat viene inizializzato quando viene registrata una transazione verificata o quando Lei ripristina esplicitamente
        gli acquisti. Ciò può avvenire anche all’avvio, quando viene consegnata una transazione verificata non completata.
        Questi servizi funzionano separatamente dall’analisi di utilizzo facoltativa e non inviano a RevenueCat la Sua libreria
        foto né il Suo database locale dei viaggi.
      </p>

      <h3>2.5 Configurazione dell’app (Firebase Remote Config)</h3>
      <p>
        Firebase Remote Config riceve informazioni sull’app, sul sistema operativo, sulla lingua, sul paese/area geografica e
        sull’installazione per fornire impostazioni delle funzioni ed esperimenti. Nella versione precedente 1.1,
        le richieste di configurazione possono avvenire anche quando l’analisi facoltativa è disattivata. Nelle versioni che contengono l’aggiornamento sulla privacy, il recupero
        remoto e gli aggiornamenti della configurazione in tempo reale richiedono il consenso all’analisi di utilizzo. La raccolta è governata dalla pulizia dei dati in sospeso e dal consenso attuale;
        l’inizializzazione in sé non costituisce una garanzia di assenza totale di traffico dell’SDK verso il servizio. Con l’analisi di utilizzo disattivata o il consenso revocato, l’App utilizza impostazioni
        delle funzioni locali/predefinite e interrompe nuovi recuperi e aggiornamenti in tempo reale. Le richieste già in corso possono comunque raggiungere il fornitore; i risultati ricevuti dopo la revoca vengono ignorati. Non sono incluse la libreria foto né il database dei viaggi.
      </p>

      <h3>2.6 Risorse cartografiche pubbliche e assistenza</h3>
      <p>
        Mapvoy scarica file pubblici di terreno e immagini dallo storage Backblaze B2 negli
        Stati Uniti (US East). Queste richieste rendono visibili
        al fornitore di hosting il Suo indirizzo IP, la risorsa richiesta e le normali informazioni di connessione.
        Il download di un file cartografico non carica la Sua libreria foto né il Suo database locale dei viaggi.
        Se ci scrive via e-mail, riceviamo il Suo indirizzo e-mail, il messaggio e gli eventuali allegati che sceglie di inviare;
        La preghiamo di inviare solo quanto necessario per risolvere la Sua richiesta.
      </p>
      <p>
        I siti web della nostra società e del prodotto sono ospitati su GitHub Pages, che registra gli indirizzi IP
        dei visitatori per motivi di sicurezza. I messaggi inviati al nostro indirizzo e-mail di assistenza vengono recapitati tramite i servizi
        e-mail di Google. Questi fornitori possono trattare informazioni sul servizio negli Stati Uniti e
        in altri paesi in cui operano; la sede della nostra persona di contatto non determina
        ogni luogo di trattamento.
      </p>

      <h2>3. Informazioni che non raccogliamo</h2>
      <p>Non raccogliamo:</p>
      <ul>
        <li>il Suo nome, indirizzo e-mail o numero di telefono per l’uso dell’app; se contatta l’assistenza via e-mail, riceviamo l’indirizzo e le informazioni che sceglie di inviare</li>
        <li>un account utente (Mapvoy non richiede l’accesso)</li>
        <li>i Suoi contatti o dati dei social network</li>
        <li>la Sua cronologia di navigazione o le altre app che utilizza</li>
        <li>la Sua libreria foto sui nostri server (le foto sono consultate e trattate localmente)</li>
        <li>identificativi di tracciamento tra app o siti web (IDFA)</li>
        <li>la Sua posizione precisa in modo continuativo in background</li>
      </ul>

      <h2>4. Servizi di terze parti</h2>
      {/* 审校：§4——「We remain responsible for the purposes and handling of personal data we determine」按 RGPD 角色译为我方作为 titolare 对所决定的目的与处理负责；「processors acting for us」译为「responsabili del trattamento che agiscono per nostro conto」（RGPD art. 28 用语）。意大利语里 responsabile 易被普通读者理解为「负责人」，请确认是否需加括注。 */}
      <p>
        Mapvoy utilizza i servizi indicati di seguito. Restiamo responsabili delle finalità e delle modalità di trattamento dei dati
        personali che determiniamo, comprese le richieste relative ai responsabili del trattamento che agiscono per nostro conto. Alcuni fornitori,
        come Apple per i pagamenti e i propri servizi di account, determinano anche le proprie finalità di trattamento;
        le loro informative spiegano tale trattamento. L’indicazione di un fornitore non trasferisce le nostre responsabilità
        né limita i Suoi diritti.
      </p>

      <table>
        <thead>
          <tr>
            <th>Servizio</th>
            <th>Finalità</th>
            <th>Informativa sulla privacy</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Apple App Store</strong></td>
            <td>Distribuzione, acquisti in-app</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Privacy Apple</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Crashlytics</strong></td>
            <td>Segnalazioni di arresti anomali (v. §2.1)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Privacy Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Analytics</strong></td>
            <td>Analisi di utilizzo e degli acquisti (v. §2.3)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Privacy Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Performance e Remote Config</strong></td>
            <td>Diagnostica delle prestazioni e configurazione dell’app (v. §2.2 e §2.5)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Privacy Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Sentry</strong></td>
            <td>Diagnostica di arresti anomali, errori e prestazioni</td>
            <td><a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Privacy Sentry</a></td>
          </tr>
          <tr>
            <td><strong>RevenueCat</strong></td>
            <td>Gestione e analisi di acquisti e abbonamenti</td>
            <td><a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noreferrer">Privacy RevenueCat</a></td>
          </tr>
          <tr>
            <td><strong>Mappe e geocodifica di Apple</strong></td>
            <td>Richieste di mappe e indirizzi</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Privacy Apple</a></td>
          </tr>
          <tr>
            <td><strong>Backblaze B2</strong></td>
            <td>Download pubblici di terreno e immagini (v. §2.6)</td>
            <td><a href="https://www.backblaze.com/company/policy/privacy" target="_blank" rel="noreferrer">Privacy Backblaze</a></td>
          </tr>
          <tr>
            <td><strong>GitHub Pages</strong></td>
            <td>Hosting del sito web e log di sicurezza (v. §2.6)</td>
            <td><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noreferrer">Privacy GitHub</a></td>
          </tr>
          <tr>
            <td><strong>Servizi e-mail di Google</strong></td>
            <td>Recapito della corrispondenza di assistenza (v. §2.6)</td>
            <td><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Privacy Google</a></td>
          </tr>
          <tr>
            <td><strong>Apple MetricKit</strong></td>
            <td>Metriche delle prestazioni (v. §2.2)</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Privacy Apple</a></td>
          </tr>
        </tbody>
      </table>

      <h3>4.1 Finalità e basi giuridiche</h3>
      <p>
        Ove si applichi la normativa sulla protezione dei dati dell’UE o del Regno Unito, alle finalità da noi
        determinate si applicano le seguenti basi giuridiche. Un’autorizzazione di iOS controlla l’accesso al dispositivo; di per sé
        non sostituisce la base giuridica né le distinte scelte di condivisione descritte sopra.
      </p>
      {/* 审校：§4.1 第 1、2 项——「necessary … under our contract with you」/「to perform our contract」按 RGPD art. 6, par. 1, lett. b) 的意大利语表述译为「necessario all’esecuzione del contratto」；最后一项「handle legal claims」按 art. 17, par. 3, lett. e) 译为「accertare, esercitare o difendere un diritto in sede giudiziaria」，比英文略正式，请确认不扩大含义。 */}
      <ul>
        <li><strong>Funzioni dell’app richieste:</strong> il trattamento dei dati locali di foto/viaggi, delle mappe richieste e delle esportazioni selezionate è necessario all’esecuzione del contratto con Lei, per fornire le funzioni da Lei richieste.</li>
        <li><strong>Acquisti e ripristino:</strong> gli identificativi delle transazioni e le informazioni sui diritti di accesso sono trattati per l’esecuzione del contratto con Lei e per fornire o ripristinare Pro. I registri richiesti dalla normativa contabile o da altre leggi applicabili sono trattati per adempiere a tali obblighi legali. Apple determina le proprie basi giuridiche per il trattamento relativo ai pagamenti e agli account.</li>
        <li><strong>Analisi facoltativa, condivisione delle prestazioni ed esperimenti di configurazione nelle versioni che contengono l’aggiornamento sulla privacy:</strong> il Suo consenso. Può revocarlo nelle Impostazioni senza perdere le funzioni principali locali; la revoca non pregiudica la liceità del trattamento effettuato prima della revoca.</li>
        <li><strong>Condivisione di arresti anomali/errori:</strong> le versioni che contengono l’aggiornamento sulla privacy si basano sul Suo consenso esplicito. La versione 1.1 utilizza un’impostazione attiva per impostazione predefinita, disattivabile (opt-out), sulla base del nostro legittimo interesse a diagnosticare i malfunzionamenti e a mantenere l’affidabilità dell’app; Lei può opporsi e disattivarla. Questa precedente impostazione predefinita non è descritta come consenso.</li>
        <li><strong>Configurazione delle versioni precedenti e sicurezza:</strong> la configurazione della versione 1.1 si basa sul nostro legittimo interesse a fornire le impostazioni delle funzioni. La protezione dell’App e il contrasto agli abusi si basano sui nostri legittimi interessi, bilanciati con i Suoi diritti. Nelle versioni che contengono l’aggiornamento sulla privacy, la configurazione remota e gli esperimenti sono facoltativi e si basano sul consenso come indicato sopra; non li classifichiamo come necessari per utilizzare l’App.</li>
        <li><strong>Assistenza:</strong> rispondere alla Sua richiesta relativa all’app o all’abbonamento è necessario per assisterLa nell’esecuzione del contratto con Lei; altra corrispondenza si basa sul nostro legittimo interesse a rispondere alle domande. Conserviamo i registri ove necessario per adempiere a obblighi legali o per accertare, esercitare o difendere un diritto in sede giudiziaria.</li>
      </ul>

      <h3>4.2 Luoghi di trattamento e garanzie per i trasferimenti</h3>
      <p>
        Vertex Horizon Inc. ha sede negli Stati Uniti. Il nostro referente per la privacy e l’assistenza si trova negli
        Stati Uniti; i fornitori di servizi e-mail possono trattare i messaggi in altri paesi.
        RevenueCat, Inc. fornisce i nostri servizi di acquisto e di gestione dei diritti di accesso negli
        Stati Uniti. La Sua libreria foto e il Suo database locale dei viaggi non vengono caricati presso di noi o
        RevenueCat nell’ambito di questi servizi.
      </p>
      {/* 审校：§4.2——「standard contractual clauses」译为「clausole contrattuali tipo」（欧盟委员会 2021/914 决定意大利语版用语）；RGPD art. 46 正文用「clausole tipo di protezione dei dati」。Swiss–U.S. Data Privacy Framework 保留英文名，链接后加意大利语说明。 */}
      <p>
        Quando la diagnostica Sentry è attiva, le segnalazioni sono archiviate negli Stati Uniti. Le società affiliate
        di Sentry che forniscono il servizio e l’assistenza tecnica possono trattare le informazioni pertinenti anche in Austria,
        Canada e Paesi Bassi. Functional Software, Inc., che opera con il nome commerciale Sentry, partecipa attualmente
        allo <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Swiss–U.S. Data Privacy Framework</a> (quadro svizzero-statunitense per la protezione dei dati) per il trattamento coperto negli Stati Uniti.
        Il nostro accordo sul trattamento dei dati con Sentry include clausole contrattuali tipo adattate al diritto
        svizzero, come soluzione di riserva quando tale quadro non copre un trasferimento.
      </p>
      <p>
        I trasferimenti coperti dalla Svizzera a{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> negli Stati Uniti si basano sullo Swiss–U.S. Data Privacy Framework.
        I trasferimenti soggetti a restrizioni dalla Svizzera a Backblaze, Inc. e RevenueCat, Inc. sono disciplinati dalle
        clausole contrattuali tipo della Commissione europea, con gli adattamenti svizzeri, incorporate rispettivamente
        nell’<a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">addendum sul trattamento dei dati di Backblaze</a> e
        nell’<a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">addendum sul trattamento dei dati di RevenueCat</a>.
        Questi accordi non significano che ogni luogo di trattamento sia coperto dal quadro statunitense
        né che Vertex Horizon Inc. sia essa stessa certificata.
      </p>
      {/* 审校：§4.2 EU/EEA、英国到美国传输段为 2026-12-20 英文源新增，机翻待审。 */}
      <p>
        Ove si applichi la normativa sulla protezione dei dati dell’UE/SEE o del Regno Unito, i trasferimenti verso
        destinatari negli Stati Uniti si avvalgono delle seguenti garanzie. I trasferimenti coperti verso{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> (per Firebase, Google Analytics e il servizio e-mail Google Workspace che recapita la nostra corrispondenza di assistenza) e verso{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Functional Software, Inc. (Sentry)</a> si basano
        sull’EU–U.S. Data Privacy Framework (quadro UE-USA per la protezione dei dati) e, per i dati del Regno Unito, sulla relativa
        UK Extension (estensione al Regno Unito). Le condizioni sul trattamento dei dati che tali fornitori hanno concluso con noi
        includono le clausole contrattuali tipo della Commissione europea, integrate per i dati del Regno Unito dall’UK International
        Data Transfer Addendum (addendum del Regno Unito sui trasferimenti internazionali di dati), come soluzione di riserva quando
        tale quadro non si applica a un trasferimento. I trasferimenti verso Backblaze, Inc. per il download di file cartografici
        pubblici sono soggetti alle clausole contrattuali tipo della Commissione europea, modificate per i dati del Regno Unito
        dall’UK Addendum, ai sensi
        dell’<a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">addendum sul trattamento dei dati di Backblaze</a>. RevenueCat, Inc. non partecipa a tale quadro; i trasferimenti dall’UE/SEE verso
        RevenueCat sono soggetti alle clausole contrattuali tipo della Commissione europea e i trasferimenti dal Regno Unito
        all’UK Addendum a tali clausole, incorporati
        nell’<a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">addendum sul trattamento dei dati di RevenueCat</a>.
        Secondo
        l’<a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Informativa sulla privacy di Apple</a>, i dati personali delle persone nel SEE, nel Regno Unito
        e in Svizzera sono controllati da Apple Distribution International Limited, in Irlanda, e i trasferimenti
        internazionali di Apple sono disciplinati da clausole contrattuali tipo. Questi accordi non significano
        che Vertex Horizon Inc. sia essa stessa certificata ai sensi del Data Privacy Framework. La Sua libreria foto,
        il Suo database locale dei viaggi e il trattamento sul dispositivo tramite Foundation Models non fanno parte di
        questi trasferimenti.
      </p>
      <p>
        I servizi Google coinvolgono Google LLC negli Stati Uniti e possono comportare trattamenti in altri
        paesi o territori. Google pubblica informazioni specifiche per servizio sulle{' '}
        <a href="https://business.safety.google/adssubprocessors/" target="_blank" rel="noreferrer">sedi dei fornitori di Analytics</a>, sui{' '}
        <a href="https://firebase.google.com/support/privacy#data_storage_and_processing_locations" target="_blank" rel="noreferrer">luoghi di trattamento globali di Firebase</a> e sui{' '}
        <a href="https://firebase.google.com/terms/subprocessors" target="_blank" rel="noreferrer">fornitori di assistenza</a>, nonché sui{' '}
        <a href="https://workspace.google.com/terms/subprocessors/" target="_blank" rel="noreferrer">paesi di trattamento e assistenza di Workspace</a>.
        Queste informazioni descrivono possibili luoghi di erogazione del servizio; i Suoi dati non vengono necessariamente trattati in ogni
        luogo elencato. Le sedi societarie dei fornitori di Analytics non sono luoghi fissi di archiviazione dei dati.
        Anche gli altri fornitori di risorse e del sito web descritti nella presente informativa possono trattare informazioni
        di connessione al di fuori del Suo paese.
        Può contattarci per conoscere i luoghi di trattamento e le garanzie specifici per servizio pertinenti alle
        Sue informazioni e richiedere, ove disponibile, una copia delle garanzie applicabili, con gli oscuramenti
        necessari a tutelare le informazioni di altre persone e le condizioni riservate.
      </p>

      <h3>4.3 Conservazione</h3>
      <ul>
        <li><strong>Contenuti locali:</strong> conservati finché non elimina i dati locali pertinenti o non elimina l’App, fatte salve le esportazioni separate, i backup del dispositivo e la rimozione tramite «Rimuovi app» come descritto al §1.1. Le immagini nella cache possono essere eliminate prima.</li>
        <li><strong>Diagnostica e analisi:</strong> la conservazione dipende dalle impostazioni dei fornitori in uso e dal tempo necessario per indagare sui malfunzionamenti o valutare l’uso delle relative funzioni. Cancelliamo o anonimizziamo i record quando non sono più necessari per tali finalità, salvo che un obbligo legale o una controversia in corso ne richieda la conservazione. La disattivazione della condivisione interrompe la condivisione futura corrispondente; non costituisce una richiesta di cancellazione dei record precedenti.</li>
        <li><strong>Impostazioni di Google Analytics:</strong> come verificato il 1° ottobre 2026, la conservazione dei dati a livello di utente e di evento è impostata su 14 mesi. Il timer dei dati utente si azzera in caso di nuova attività, quindi i dati associati a un identificativo utente attivo possono essere conservati più a lungo. Questa impostazione non limita la maggior parte dei report aggregati standard né le copie indipendenti in altri servizi. <a href="https://support.google.com/analytics/answer/7667196?hl=en" target="_blank" rel="noreferrer">Google spiega questi limiti</a>. La modifica di una preferenza di condivisione non cancella di per sé questi record precedenti.</li>
        <li><strong>Registri degli acquisti:</strong> conservati per quanto necessario a fornire e ripristinare i diritti di accesso e a gestire rimborsi o controversie, nonché per l’eventuale periodo di conservazione obbligatorio previsto dalla legge. La conservazione dei registri di pagamento di Apple è determinata da Apple.</li>
        <li><strong>Assistenza:</strong> conservata durante la risoluzione della Sua richiesta e di eventuali seguiti necessari, quindi cancellata quando non è più necessaria, salvo i registri richiesti per obblighi legali o controversie.</li>
      </ul>
      <p>
        Non garantiamo un unico periodo di conservazione per tutti i sistemi dei fornitori. Ci contatti per conoscere le
        impostazioni attuali o per richiedere la cancellazione dei record che La riguardano. Le copie nei sistemi di backup
        dei fornitori possono rimanere fino al completamento dei normali cicli di cancellazione di tali sistemi; le eccezioni
        di conservazione previste dalla legge Le saranno spiegate quando si applicano alla Sua richiesta.
      </p>

      <OptionalTransferDetails language="it" />

      <h2>5. Acquisti in-app (Mapvoy Pro)</h2>
      <p>
        Mapvoy offre prodotti in abbonamento («Mapvoy Pro»). Le transazioni degli abbonamenti sono gestite da Apple.
        RevenueCat tratta la cronologia delle transazioni, lo stato dell’abbonamento e gli identificativi dell’app descritti al §2.4.
        Non vediamo il Suo Account Apple, il Suo metodo di pagamento né il Suo indirizzo di fatturazione.
      </p>
      <p>Per gestire o annullare l’abbonamento:</p>
      <ol>
        <li>Apra l’app Impostazioni su iPhone</li>
        <li>Tocchi il Suo nome in alto</li>
        <li>Tocchi <strong>Abbonamenti</strong></li>
        <li>Selezioni Mapvoy</li>
      </ol>
      <p>
        La procedura di rimborso di Apple si applica senza limitare i diritti inderogabili dei consumatori.
        Consulti <a href="https://support.apple.com/it-it/HT202039" target="_blank" rel="noreferrer">Abbonamenti Apple</a>.
      </p>

      <h2>6. Privacy dei minori</h2>
      <p>
        Mapvoy non è destinata ai minori di 13 anni. Se ritiene che un minore ci abbia fornito informazioni
        personali, ci contatti affinché possiamo verificare e dare seguito alla richiesta.
      </p>
      <p>
        Le norme locali possono prevedere un’età più elevata per prestare autonomamente il consenso alla condivisione facoltativa dei dati.
        Nelle versioni che contengono la conferma regionale della condivisione, quando attiva l’analisi di utilizzo o
        le segnalazioni dei crash Le viene chiesto di confermare di poter prestare il consenso per sé in base alle norme del luogo in cui
        vive. Se non può confermarlo, lasci disattivata tale condivisione; le funzioni principali locali restano disponibili.
        La dichiarazione registra sul Suo dispositivo solo la versione dell’informativa e l’ora. Non raccoglie
        la Sua data di nascita o il Suo paese, non viene inviata a un servizio di analisi e non costituisce una prova verificata dell’età
        o dell’autorizzazione dei genitori. Una preferenza di condivisione salvata in precedenza non è considerata una nuova dichiarazione.
      </p>
      {/* 审校：§6——意大利 14 岁与 Codice privacy art. 2-quinquies 一致，照译未改；「Czechia」译 Cechia（§4.4 国家列表按源文 Czech Republic 译 Repubblica Ceca），请确认是否统一。 */}
      <p>
        Per questa condivisione facoltativa, l’età per prestare autonomamente il consenso è di 13 anni in Svezia, Finlandia e Portogallo,
        14 anni in Austria e Italia, 15 anni in Danimarca e Cechia e 16 anni in Germania e Paesi Bassi. Al di sotto di tale età, lasci disattivata la condivisione facoltativa.
        Queste soglie non innalzano l’età per utilizzare le funzioni locali di Mapvoy. Può sempre
        disattivare la condivisione; le soglie non Le impediscono di contattarci per revocare il consenso
        o per chiedere informazioni sui Suoi diritti in materia di privacy.
      </p>

      <h2>7. I Suoi diritti</h2>
      <p>
        Può gestire i dati locali dell’app e le preferenze di condivisione sul Suo dispositivo. Per domande o richieste
        sulle informazioni che trattiamo noi o che i fornitori trattano per nostro conto, ci contatti all’indirizzo indicato di seguito.
        In base alla legge applicabile, può chiedere l’accesso, la rettifica, la cancellazione, la limitazione o la
        portabilità, opporsi al trattamento basato sul legittimo interesse e revocare il consenso senza pregiudicare
        la liceità del trattamento precedente. Questi diritti sono soggetti a limiti di legge, che Le spiegheremo
        se applicabili. Non adottiamo nei Suoi confronti decisioni basate unicamente sul trattamento automatizzato
        che producano effetti giuridici o che incidano in modo analogo significativamente sulla Sua persona.
      </p>
      {/* 审校：§7 删除／导出两项——App 设置页入口行显示「Gestione dati」，进入后的页面标题为「Dati」；译文按用户点击的入口行用「Gestione dati」，请确认（或待 App 统一两处文案）。 */}
      <ul>
        <li><strong>Dati locali:</strong> i viaggi salvati sono disponibili all’interno di Mapvoy. Non deteniamo una copia remota della Sua libreria foto o del Suo database dei viaggi e non possiamo cancellare questi record locali da un server. Li gestisca sul Suo dispositivo con i controlli indicati di seguito.</li>
        <li><strong>Cancellazione:</strong> utilizzi Impostazioni → Gestione dati per i controlli locali, oppure elimini l’App. La rimozione tramite «Rimuovi app» conserva i dati. Nessuna di queste azioni cancella le foto, le esportazioni o i backup esterni, gli abbonamenti Apple, i registri degli acquisti né la diagnostica già ricevuta dai fornitori. Le richieste a noi rivolte riguardano solo i record che deteniamo effettivamente o che i fornitori trattano per nostro conto, come la corrispondenza di assistenza, i registri degli acquisti o la diagnostica. Le gestiamo in base ai diritti e agli obblighi di conservazione applicabili; Le spiegheremo se non deteniamo alcun record corrispondente o se si applica un obbligo legale di conservazione. Le richieste relative all’account o ai pagamenti Apple possono essere rivolte anche ad Apple.</li>
        <li><strong>Esportazione:</strong> Impostazioni → Gestione dati → Esporta dati offre dati selezionati in formato JSON, CSV o GPX. Questi file non sono un backup completo ripristinabile e non includono i file originali delle foto né tutte le modifiche/impostazioni. Nelle versioni che contengono l’aggiornamento sulla privacy, la funzione separata Backup e ripristino conserva i record personali supportati; non copia i file originali di Foto né ogni preferenza.</li>
        <li><strong>Controlli di condivisione:</strong> Impostazioni → Privacy e sicurezza → Condividi analisi di utilizzo / Condividi segnalazioni dei crash. La disattivazione interrompe la condivisione corrispondente; non cancella le segnalazioni ricevute in precedenza.</li>
      </ul>
      <p>
        Per le richieste di esercizio dei diritti ai sensi della normativa dell’UE o del Regno Unito, rispondiamo senza ingiustificato ritardo e, di norma, entro un mese
        di calendario. Se la legge consente una proroga per la complessità o il numero delle richieste, possiamo prorogare il termine
        di ulteriori due mesi al massimo e Le spiegheremo il motivo entro il primo mese. Possiamo chiederLe
        informazioni proporzionate per verificare la Sua identità o individuare i record dell’installazione pertinenti.
        La preghiamo di non inviare per e-mail la Sua libreria foto o la cronologia completa delle posizioni solo per presentare una richiesta.
      </p>
      <p>
        Per le richieste di accesso e rettifica ai sensi della normativa canadese, rispondiamo entro il termine previsto dalla
        legge federale o provinciale applicabile, di norma 30 giorni. Per le richieste di accesso e rettifica in Québec,
        rispondiamo per iscritto entro 30 giorni. Motiviamo ogni eventuale rifiuto e indichiamo la procedura di
        riesame disponibile. Una proroga si applica solo se la legge pertinente lo consente e se forniamo
        la comunicazione richiesta. Può contattarci in inglese o in francese.
      </p>
      {/* 审校：§7 投诉段与 §10——「privacy officer」译为「referente per la privacy」，刻意不用「responsabile della protezione dei dati / RPD」（RGPD art. 37 的 DPO，英文源未声称已指定 DPO），也避开与 responsabile del trattamento（处理者）混淆；请确认。 */}
      <p>
        Per presentare un reclamo in materia di privacy, anche dal Québec, scriva via e-mail al nostro referente per la privacy all’indirizzo
        indicato di seguito descrivendo il problema. Svolgiamo gli opportuni accertamenti, La aggiorniamo sull’andamento
        e Le comunichiamo l’esito senza ingiustificato ritardo. Per i reclami relativi alla protezione dei dati nel Regno Unito,
        confermiamo la ricezione entro 30 giorni. Non sono richiesti moduli particolari né servizi a pagamento.
      </p>
      {/* 审校：§7 监管机构段——英文源未列意大利 Garante per la protezione dei dati personali，按任务规则不自行增加；FDPIC 译为意大利语官方名 IFPDT（Incaricato federale della protezione dei dati e della trasparenza），链接仍指向英文页 edoeb.admin.ch/en（存在 /it 版本）。是否为意大利及瑞士意语用户补列 Garante、改链 /it，请法务决定（须先改英文源）。 */}
      <p>
        Può proporre reclamo all’autorità di controllo per la protezione dei dati del Suo paese o proporre un ricorso giurisdizionale. Nel Regno Unito,
        contatti l’<a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">Information Commissioner’s Office</a>;
        in Irlanda, la <a href="https://www.dataprotection.ie/en/individuals/exercising-your-rights/complaints-handling-investigations-and-enforcement-individuals" target="_blank" rel="noreferrer">Data Protection Commission</a>.
        Può inoltre contattare la <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer">CNIL (Francia)</a>,{' '}
        la <a href="https://cnpd.public.lu/en/particuliers/faire-valoir/formulaire-plainte.html" target="_blank" rel="noreferrer">CNPD (Lussemburgo)</a>,{' '}
        l’<a href="https://idpc.org.mt/for-individuals/" target="_blank" rel="noreferrer">IDPC (Malta)</a>,{' '}
        l’<a href="https://www.edoeb.admin.ch/en" target="_blank" rel="noreferrer">IFPDT (Svizzera)</a> o l’autorità canadese federale o provinciale competente.
        Non è tenuto a rinunciare a tali diritti per contattarci prima.
      </p>
      <p>
        Per domande: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <p>
        Per le richieste di accesso o rettifica ai sensi del Privacy Act della Nuova Zelanda, adotteremo e Le comunicheremo
        la nostra decisione non appena ragionevolmente possibile ed entro 20 giorni lavorativi, salvo che si applichi una proroga
        consentita dalla legge. Se prorogheremo tale termine, glielo comunicheremo entro gli stessi 20 giorni lavorativi,
        spiegandone il motivo e il nuovo termine e indicandoLe come presentare reclamo al{' '}
        <a href="https://www.privacy.org.nz/your-rights/making-a-complaint/" target="_blank" rel="noreferrer">New Zealand Privacy Commissioner</a>.
      </p>
      <h2>8. Sicurezza dei dati</h2>
      <ul>
        <li>Le Sue foto, posizioni e i dati dei Suoi viaggi sono archiviati sul Suo dispositivo, protetti dall’isolamento sandbox di iOS.</li>
        <li>L’eventuale traffico di rete generato da Mapvoy utilizza HTTPS/TLS.</li>
        <li>Limitiamo la condivisione al di fuori del dispositivo alle finalità descritte sopra. Nessun metodo di archiviazione o trasmissione è esente da rischi. Protegga il Suo dispositivo, i backup e i record di posizione esportati e verifichi la destinazione prima di condividere.</li>
      </ul>

      <h2>9. Modifiche alla presente informativa</h2>
      <p>
        Potremmo aggiornare la presente Informativa sulla privacy. La data di «Ultimo aggiornamento» indicata in alto riporterà la modifica più recente.
        Le modifiche sostanziali saranno comunicate tramite un avviso nell’app.
      </p>

      <h2>10. Contatti</h2>
      <p>
        Il nostro referente per la privacy gestisce le domande e le richieste in materia di protezione dei dati, comprese quelle provenienti da
        Singapore. Può contattarlo all’indirizzo <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      <p>
        <strong>E-mail:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Titolare del trattamento:</strong> Vertex Horizon Inc.<br />
        <strong>Indirizzo postale:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Telefono aziendale:</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        Costituita nel Delaware, Stati Uniti, il 17 febbraio 2026. Autorità di registrazione:
        Delaware Secretary of State, Division of Corporations. Numero di fascicolo nel Delaware (file number): 10514361.
        Rappresentata da Guikai Huang, Presidente e Amministratore delegato (President and Chief Executive Officer).
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/terms/it')} navigate={navigate}>Condizioni d’uso</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Assistenza</NavLink>
        </span>
      </div>
    </article>
  )
}
