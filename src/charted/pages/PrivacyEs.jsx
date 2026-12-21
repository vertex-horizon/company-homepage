import OptionalTransferDetails from './OptionalTransferDetails.jsx'
import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：西班牙语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）；2026-12-20 按英文源修订同步：§4.2 EU/EEA、英国传输依据，条款版本号与菜单路径，Apple Account。
 *
 * 发布条件：当地法务审校通过、删除页面顶部的 LegalDraftNotice、并把 routeMetadata 里本页的 draft 改为 false 之后才算发布。
 * 英文版是事实与义务的权威来源；本页只是它的译本，不增删、不改写法律实质，也不按目标国家补充本地条款。
 *
 * 语言口径：中性国际西语，同时供西班牙（es-ES）与拉美（es-419）读者使用；称呼用 usted，不用 vosotros / vos 与地区口语。
 * GDPR 术语按西班牙语官方版 RGPD（responsable del tratamiento、encargado del tratamiento、interés legítimo、
 * consentimiento、interesado、supresión、limitación del tratamiento）。App 界面名称取 es 列；es-419 不同处见审校注释。
 */
export default function PrivacyEs({ navigate }) {
  return (
    <article className="c-doc" lang="es">
      <header>
        <h1>Política de privacidad</h1>
        <div className="c-doc-meta">
          <span><strong>Última actualización:</strong> 20 de diciembre de 2026</span>
          <span><strong>Fecha de entrada en vigor:</strong> 1 de octubre de 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/privacy">Borrador de traducción automática pendiente de revisión jurídica; aún no está en vigor. Por ahora se aplica la versión en inglés.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Nombre de la App:</strong> Mapvoy. El proveedor es Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="privacy" current="privacyEs" navigate={navigate} />

      <p>
        Mapvoy ha sido desarrollada por <strong>Vertex Horizon Inc.</strong> («nosotros», «nos», «nuestro»).
        Esta Política de privacidad explica qué datos recopila Mapvoy, cómo se utilizan
        y qué opciones tiene usted.
      </p>
      <p>
        <strong>Nota sobre versiones:</strong> Las distintas versiones instaladas pueden tener controles de privacidad y valores predeterminados de uso compartido diferentes.
        Las indicaciones sobre el funcionamiento que figuran a continuación distinguen la versión anterior 1.1 de las versiones que incluyen la actualización de privacidad.
        Compruebe qué versión de la app tiene instalada y su configuración de uso compartido. La actualización de este aviso no modifica el
        funcionamiento de una app instalada más antigua.
      </p>

      <div className="c-doc-summary">
        <strong>En resumen:</strong> Mapvoy es una app que prioriza la privacidad.
        No operamos ningún servidor (backend) que almacene su fototeca ni su base de datos local de viajes, ni
        conservamos copias remotas de ellas. Los servicios de Apple
        procesan las solicitudes de mapas y direcciones. Utilizamos Apple y RevenueCat para las compras, Firebase y
        Sentry para los diagnósticos, y análisis de uso opcionales. Estos servicios reciben identificadores
        técnicos y la información que se describe a continuación. No recibimos su Cuenta de Apple ni sus datos de pago.
      </div>

      <h2>1. Información que tratamos en el dispositivo</h2>
      <p>
        Cuando usted utiliza Mapvoy, la app lee los siguientes datos de su dispositivo.{' '}
        <strong>Su fototeca y su base de datos de viajes se almacenan localmente</strong>:
      </p>

      <h3>1.1 Metadatos de la fototeca</h3>
      {/* 审校：§1.1（及 §4.3、§7 “Deletion”、条款 §2/§4）—— “offloading the App” 按 Apple 西语 iOS 的官方叫法译为 «desinstalar la App» （iOS「Desinstalar app」= 保留文稿与数据），“removing/deleting the App” 译为 «eliminar la App»。普通读者可能把 desinstalar 理解为彻底删除，故正文首次出现时加了括注 «opción de iOS distinta de eliminarla»（译者添加的说明，不改变原意）；请确认此区分在西班牙与拉美读者中都足够清楚。 */}
      <ul>
        <li><strong>Qué:</strong> Coordenadas GPS (latitud/longitud), marcas de tiempo e información de la cámara incrustadas en sus fotos (metadatos EXIF).</li>
        <li><strong>Por qué:</strong> Para situar sus fotos en el globo terráqueo y detectar sus viajes automáticamente.</li>
        <li><strong>Almacenamiento y solicitudes:</strong> Los metadatos de las fotos se almacenan en la base de datos local de Mapvoy. Cuando usted solicita detalles de un lugar o mapas, los servicios de geocodificación y de mapas de Apple pueden recibir las coordenadas o la región del mapa necesarias para responder a la solicitud.</li>
        <li><strong>Durante cuánto tiempo:</strong> Hasta que usted elimine los registros locales o elimine la App. Desinstalar la App (opción de iOS distinta de eliminarla) conserva sus documentos y datos. Eliminarla no borra los originales de Fotos de Apple, las exportaciones que haya guardado en otro lugar ni las copias incluidas en copias de seguridad del dispositivo o del sistema; gestiónelas por separado a través de Apple o del proveedor de almacenamiento que haya elegido.</li>
        <li><strong>Datos de imagen:</strong> Mapvoy accede a las fotos mediante PhotoKit de Apple para la exploración, el análisis local de escenas y de calidad, y los momentos destacados. Fotos de Apple puede descargar fotos de iCloud cuando sea necesario. El Acceso limitado restringe las fotos disponibles para la App. No subimos su fototeca a nuestros servidores. Usted controla cualquier exportación o uso compartido que inicie.</li>
      </ul>

      <h3>1.2 Ubicación del dispositivo</h3>
      <ul>
        <li><strong>Qué:</strong> Su ubicación actual cuando utiliza funciones de ubicación, como mostrar su posición en el mapa. Puede ser precisa si activa Ubicación exacta en iOS; de lo contrario, iOS proporciona una ubicación aproximada.</li>
        <li><strong>Por qué:</strong> Para mostrar su posición actual en el globo terráqueo.</li>
        <li><strong>Tratamiento:</strong> La app utiliza la ubicación localmente; los servicios de mapas y de geocodificación de Apple pueden procesar una solicitud de ubicación o de región del mapa cuando usted utiliza esas funciones.</li>
        <li><strong>Permiso:</strong> Mapvoy solo solicita el permiso «Cuando se use la app». No solicitamos el permiso «Siempre» ni la ubicación en segundo plano. Puede cambiar el permiso y la precisión de la ubicación en los Ajustes de iOS.</li>
      </ul>

      <h3>1.3 Micrófono y reconocimiento de voz (opcional)</h3>
      <ul>
        <li><strong>Qué:</strong> Entrada de voz para la búsqueda de viajes.</li>
        <li><strong>Por qué:</strong> Para convertir sus consultas habladas en búsquedas.</li>
        <li><strong>Tratamiento y límite entre versiones:</strong> La versión anterior 1.1 utiliza el reconocimiento de voz de Apple sin exigir el reconocimiento en el dispositivo; Apple puede procesar su audio en sus servidores. En las versiones que incluyen la actualización de privacidad, la búsqueda por voz requiere que el reconocimiento en el dispositivo de Apple sea compatible con el idioma actual y procesa el audio localmente. Si no está disponible, utilice la búsqueda con el teclado; la App no recurre al reconocimiento en servidor. Las condiciones de privacidad de Apple se aplican a su servicio de voz.</li>
        <li><strong>Permiso:</strong> Solo se solicita si usted toca el botón del micrófono.</li>
      </ul>

      <h3>1.4 Contenido generado por IA (Apple Foundation Models)</h3>
      <ul>
        <li><strong>Qué:</strong> Cuando están disponibles, Mapvoy utiliza los Foundation Models de Apple en el dispositivo para generar relatos de viaje a partir de la información local de los viajes.</li>
        <li><strong>Por qué:</strong> Para escribir un resumen poético de cada viaje.</li>
        <li><strong>Dónde permanece:</strong> Esta generación se ejecuta en su dispositivo. Mapvoy no envía sus instrucciones (prompts), sus fotos ni su base de datos de viajes a ningún servicio de IA en la nube. Puede optar por compartir el texto generado o el contenido exportado con otras apps.</li>
        <li><strong>Disponibilidad:</strong> El texto generativo requiere iOS 26 o posterior, un dispositivo compatible y que Apple Intelligence esté disponible para su idioma y región, con los modelos listos. En caso contrario, Mapvoy utiliza resúmenes locales basados en plantillas. Pro no activa Apple Intelligence.</li>
      </ul>

      <h2>2. Información enviada fuera del dispositivo (limitada)</h2>

      <h3>2.1 Diagnóstico de fallos y errores (Firebase Crashlytics y Sentry)</h3>
      {/* 审校：全文 App 菜单路径 —— App 内 “Settings” 按 es 界面译为 «Ajustes»（如 Ajustes → Privacidad y seguridad）；es-419（拉美）界面叫 «Configuración»，iOS 系统「设置」App 在拉美西语 iOS 中同样叫 «Configuración»。其余菜单名（Privacidad y seguridad、Compartir análisis de uso、Compartir informes de fallos、Datos、Exportar datos、Copia de seguridad y restauración、Mapvoy Pro、Gestionar suscripción、Acerca de y legal、Avisos de terceros、Restaurar compras）两种变体相同。请决定是否写成 «Ajustes (Configuración)» 并列两种叫法。 */}
      {/* 审校：§2.1、§4.1 —— “explicit consent / explicit opt-in” 译为 «consentimiento explícito / aceptación explícita»，对应西语版 RGPD 第 9、49 条用语；拉美各国法律（如墨西哥 LFPDPPP）习惯用 «consentimiento expreso»。两者在 RGPD 语境下含义不同（explícito 门槛更高），按英文原意保留 explícito。 */}
      <ul>
        <li><strong>Qué:</strong> Trazas de fallos, errores no fatales, bloqueos de la app, versiones de la app y del sistema operativo, información del dispositivo, identificadores de instalación y contexto técnico, como la pantalla actual y los diagnósticos de solicitudes de red.</li>
        <li><strong>Por qué:</strong> Para diagnosticar fallos y mejorar la fiabilidad. Los informes pueden asociarse a una instalación o a un dispositivo.</li>
        <li><strong>Control:</strong> En la versión anterior 1.1, los informes de fallos están activados de forma predeterminada, sin perjuicio de la preferencia que usted haya guardado. En las versiones que incluyen la actualización de privacidad, los informes de fallos de la versión de App Store están desactivados de forma predeterminada y compartirlos requiere su aceptación explícita (opt-in). Puede cambiar Compartir informes de fallos en Ajustes → Privacidad y seguridad. Desactivarlo detiene el envío futuro correspondiente; no elimina los informes ya recibidos.</li>
        <li><strong>Comportamiento tras la actualización de privacidad:</strong> Un ajuste anterior activado de forma predeterminada no se considera consentimiento. Firebase se inicializa con la recopilación de análisis y de fallos desactivada; la recopilación se rige por la elección explícita de uso compartido correspondiente y por la limpieza de los datos pendientes. La inicialización del SDK no garantiza la ausencia total de tráfico con el servicio. Los registros de diagnóstico locales no se suben automáticamente por el mero hecho de existir en su dispositivo.</li>
        <li><strong>Imágenes:</strong> Session Replay está desactivado en la versión de App Store. Mapvoy no adjunta imágenes de la fototeca a estos informes.</li>
        <li><strong>Proveedores:</strong> <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase</a> y <a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Sentry</a>.</li>
      </ul>

      <h3>2.2 Diagnóstico de rendimiento</h3>
      <ul>
        <li><strong>Qué:</strong> Tiempos de inicio y de operaciones, latencia de red, uso de recursos e información del dispositivo y de la app. La versión 1.1 puede utilizar Firebase Performance, incluida una segmentación geográfica aproximada basada en la IP de conexión. En las versiones que incluyen la actualización de privacidad, la recopilación automática y la instrumentación de Firebase Performance están desactivadas de forma permanente.</li>
        <li><strong>Proveedores:</strong> La versión 1.1 puede utilizar Firebase Performance y trazas de rendimiento de Sentry por muestreo. En las versiones que incluyen la actualización de privacidad, están desactivados el trazado de rendimiento de Sentry, tanto automático como creado por la app, y Session Replay. Los diagnósticos de Apple MetricKit y los registros de rendimiento locales se tratan en el dispositivo; determinados resúmenes técnicos de rendimiento utilizan el canal opcional de análisis.</li>
        <li><strong>Control:</strong> Los análisis de uso y el envío de datos de rendimiento están desactivados de forma predeterminada en la versión anterior 1.1 de App Store y en las versiones que incluyen la actualización de privacidad, sin perjuicio de las preferencias explícitas guardadas. Puede cambiar Compartir análisis de uso en Ajustes → Privacidad y seguridad. Desactivarlo detiene el envío futuro correspondiente y descarta los eventos pendientes de la app; no elimina los datos ya recibidos por un proveedor ni anula las solicitudes ya entregadas.</li>
      </ul>

      <h3>2.3 Análisis de uso (Firebase Analytics)</h3>
      <ul>
        <li><strong>Qué:</strong> Interacciones con funciones, eventos de configuración inicial y de suscripción, eventos de compra, preferencias de la app, identificadores de instancia de la app y del dispositivo, y ubicación aproximada derivada de la conexión de red. Estos eventos no incluyen imágenes de la fototeca ni los campos GPS precisos utilizados para crear su base de datos de viajes.</li>
        <li><strong>Por qué:</strong> Para comprender el uso de las funciones y mejorar la app. Los eventos pueden asociarse a la misma instalación de la app o al mismo dispositivo.</li>
        <li><strong>Control:</strong> Desactivado de forma predeterminada en la versión de App Store; cambie Compartir análisis de uso en Ajustes → Privacidad y seguridad.</li>
      </ul>

      <h3>2.4 Compras (Apple y RevenueCat)</h3>
      <ul>
        <li><strong>Qué:</strong> Apple procesa los pagos. RevenueCat recibe el historial de compras/transacciones y el estado de la suscripción, así como un ID de usuario de la app persistente y generado aleatoriamente, que también se utiliza como token de cuenta de la app de StoreKit (app account token). La versión 1.1 también envía atributos de suscriptor relativos a la variante de compilación, la región amplia y la cohorte de diagnóstico; las versiones que incluyen la actualización de privacidad eliminan estos atributos de suscriptor definidos por Mapvoy. RevenueCat y los SDK de Apple pueden seguir recibiendo la información ordinaria de la app, del dispositivo, de la tienda/país y de la conexión necesaria para prestar sus servicios.</li>
        <li><strong>Por qué:</strong> Validación de compras, restauración de compras, gestión de suscripciones y análisis de suscripciones.</li>
        <li><strong>Control:</strong> Los servicios de compra funcionan con independencia del interruptor opcional de análisis de uso. No recibimos su Cuenta de Apple, los datos de su tarjeta de pago ni su dirección de facturación.</li>
      </ul>

      <p>
        En las versiones anteriores a la actualización de sincronización de compras bajo demanda, los servicios de compra se inicializan cuando
        se inicia Mapvoy. En ese momento, RevenueCat puede recibir el ID de usuario
        persistente de la app e información técnica sobre la app, el dispositivo y la conexión, aunque usted
        no haya comprado Mapvoy Pro. En las versiones que incluyen esa actualización, StoreKit comprueba los derechos de acceso
        locales y RevenueCat se inicializa cuando se registra una transacción verificada o cuando usted restaura
        las compras de forma expresa. Esto también puede ocurrir al iniciar la app cuando se entrega una transacción verificada no finalizada.
        Estos servicios funcionan con independencia de los análisis de uso opcionales y no envían su fototeca
        ni su base de datos local de viajes a RevenueCat.
      </p>

      <h3>2.5 Configuración de la app (Firebase Remote Config)</h3>
      <p>
        Firebase Remote Config recibe información sobre la app, el sistema operativo, el idioma, el país/región y la
        instalación para proporcionar ajustes de funciones y experimentos. En la versión anterior 1.1,
        pueden producirse solicitudes de configuración incluso cuando los análisis opcionales están desactivados. En las versiones que incluyen la actualización de privacidad, la obtención
        remota y las actualizaciones de configuración en tiempo real requieren el consentimiento para los análisis de uso. La recopilación se rige por la limpieza de los datos pendientes y por el consentimiento vigente;
        la inicialización en sí no garantiza la ausencia total de tráfico con el servicio del SDK. Con los análisis de uso desactivados o con el consentimiento retirado, la App utiliza ajustes
        de funciones locales o predeterminados y detiene las nuevas obtenciones y las actualizaciones en tiempo real. Las solicitudes ya en curso pueden llegar al proveedor; los resultados recibidos después de la retirada se ignoran. No se incluye la fototeca ni la base de datos de viajes.
      </p>

      <h3>2.6 Recursos cartográficos públicos y soporte</h3>
      <p>
        Mapvoy descarga archivos públicos de terreno y de imágenes desde el almacenamiento Backblaze B2 en
        Estados Unidos (US East). Estas solicitudes exponen
        al proveedor de alojamiento su dirección IP, el recurso solicitado y la información ordinaria de conexión.
        Descargar un archivo de mapa no sube su fototeca ni su base de datos local de viajes.
        Si nos escribe por correo electrónico, recibimos su dirección de correo, su mensaje y los archivos adjuntos que decida enviar;
        le rogamos que envíe solo lo necesario para resolver su solicitud.
      </p>
      <p>
        Nuestros sitios web de empresa y de producto están alojados en GitHub Pages, que registra las direcciones IP
        de los visitantes por motivos de seguridad. Los mensajes enviados a nuestro correo de soporte se entregan a través de los servicios
        de correo electrónico de Google. Estos proveedores pueden tratar información del servicio en Estados Unidos y
        en otros países donde operan; la ubicación de nuestra persona de contacto no determina
        todos los lugares de tratamiento.
      </p>

      <h2>3. Información que no recopilamos</h2>
      <p>No recopilamos:</p>
      <ul>
        <li>Su nombre, su dirección de correo electrónico ni su número de teléfono para usar la app; si se pone en contacto con el soporte por correo electrónico, recibimos la dirección y la información que decida enviar</li>
        <li>Una cuenta de usuario (Mapvoy no requiere iniciar sesión)</li>
        <li>Sus contactos ni sus datos de redes sociales</li>
        <li>Su historial de navegación ni las otras apps que utiliza</li>
        <li>Su fototeca en nuestros servidores (el acceso a las fotos y su procesamiento se realizan localmente)</li>
        <li>Identificadores de seguimiento entre apps o sitios web (IDFA)</li>
        <li>Su ubicación precisa de forma continua en segundo plano</li>
      </ul>

      <h2>4. Servicios de terceros</h2>
      {/* 审校：§4 —— “processors acting for us” 译为 RGPD 术语 «encargados del tratamiento que actúan por cuenta nuestra»；“we remain responsible” 用 «seguimos siendo responsables» 的一般含义，未写成 «responsable del tratamiento» 以免改变句子结构。请确认表述与西语 RGPD 第 4 条第 7、8 项定义一致。 */}
      <p>
        Mapvoy utiliza los servicios que se indican a continuación. Seguimos siendo responsables de los fines y del tratamiento de los datos
        personales que determinamos, incluidas las solicitudes relativas a los encargados del tratamiento que actúan por cuenta nuestra. Algunos proveedores, como
        Apple para los pagos y sus servicios de cuenta, también determinan sus propios fines de tratamiento;
        sus políticas explican ese tratamiento. Incluir a un proveedor en esta lista no transfiere nuestras responsabilidades
        ni limita sus derechos.
      </p>

      <table>
        <thead>
          <tr>
            <th>Servicio</th>
            <th>Finalidad</th>
            <th>Política de privacidad</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Apple App Store</strong></td>
            <td>Distribución, compras dentro de la app</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Privacidad de Apple</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Crashlytics</strong></td>
            <td>Informes de fallos (véase §2.1)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Privacidad de Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Analytics</strong></td>
            <td>Análisis de uso y de compras (véase §2.3)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Privacidad de Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Performance y Remote Config</strong></td>
            <td>Diagnóstico de rendimiento y configuración de la app (véanse §2.2 y §2.5)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Privacidad de Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Sentry</strong></td>
            <td>Diagnóstico de fallos, errores y rendimiento</td>
            <td><a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Privacidad de Sentry</a></td>
          </tr>
          <tr>
            <td><strong>RevenueCat</strong></td>
            <td>Gestión y análisis de compras y suscripciones</td>
            <td><a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noreferrer">Privacidad de RevenueCat</a></td>
          </tr>
          <tr>
            <td><strong>Apple Maps y geocodificación</strong></td>
            <td>Solicitudes de mapas y direcciones</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Privacidad de Apple</a></td>
          </tr>
          <tr>
            <td><strong>Backblaze B2</strong></td>
            <td>Descargas públicas de terreno e imágenes (véase §2.6)</td>
            <td><a href="https://www.backblaze.com/company/policy/privacy" target="_blank" rel="noreferrer">Privacidad de Backblaze</a></td>
          </tr>
          <tr>
            <td><strong>GitHub Pages</strong></td>
            <td>Alojamiento del sitio web y registros de seguridad (véase §2.6)</td>
            <td><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noreferrer">Privacidad de GitHub</a></td>
          </tr>
          <tr>
            <td><strong>Servicios de correo electrónico de Google</strong></td>
            <td>Entrega de la correspondencia de soporte (véase §2.6)</td>
            <td><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Privacidad de Google</a></td>
          </tr>
          <tr>
            <td><strong>Apple MetricKit</strong></td>
            <td>Métricas de rendimiento (véase §2.2)</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Privacidad de Apple</a></td>
          </tr>
        </tbody>
      </table>

      <h3>4.1 Fines y bases jurídicas</h3>
      {/* 审校：§4.1 —— “legal bases” 译为 «bases jurídicas»，“under our contract with you / to perform our contract” 对应 RGPD 第 6.1.b 条「ejecución de un contrato」，“legitimate interest” 为 «interés legítimo»，“legal obligations” 为 «obligaciones legales»。“handle legal claims”（Support 一项）直译为 «atender reclamaciones legales»，未改用 RGPD 第 17.3.e 条的固定说法「formulación, el ejercicio o la defensa de reclamaciones」，以免扩大英文原意；请法务决定是否改用固定说法。 */}
      <p>
        Cuando se aplique la normativa de protección de datos de la UE o del Reino Unido, las siguientes bases se aplican a los fines que
        determinamos. Un permiso de iOS controla el acceso al dispositivo; por sí mismo no sustituye la base
        jurídica ni las opciones de uso compartido independientes descritas anteriormente.
      </p>
      <ul>
        <li><strong>Funciones de la app solicitadas:</strong> El tratamiento de los datos locales de fotos/viajes, de los mapas solicitados y de las exportaciones seleccionadas es necesario para prestar las funciones que usted solicita en virtud de nuestro contrato con usted.</li>
        <li><strong>Compras y restauración:</strong> Los identificadores de transacción y la información sobre derechos de acceso se tratan para ejecutar nuestro contrato y proporcionar o restaurar Pro. Los registros exigidos por la legislación contable u otras leyes aplicables se tratan para cumplir esas obligaciones legales. Apple determina sus propias bases para el tratamiento de los pagos y de las cuentas.</li>
        <li><strong>Análisis opcionales, envío de datos de rendimiento y experimentos de configuración en las versiones que incluyen la actualización de privacidad:</strong> Su consentimiento. Puede retirarlo en Ajustes sin perder las funciones básicas locales; la retirada no afecta a la licitud del tratamiento realizado antes de ella.</li>
        <li><strong>Envío de informes de fallos/errores:</strong> Las versiones que incluyen la actualización de privacidad se basan en su consentimiento explícito. La versión 1.1 utiliza un ajuste activado de forma predeterminada con posibilidad de exclusión (opt-out), basado en nuestro interés legítimo en diagnosticar fallos y mantener la fiabilidad de la app; usted puede oponerse y desactivarlo. Este valor predeterminado anterior no se describe como consentimiento.</li>
        <li><strong>Configuración anterior y seguridad:</strong> La configuración de la versión 1.1 se basa en nuestro interés legítimo en proporcionar ajustes de funciones. La protección de la App y la lucha contra los abusos se basan en nuestros intereses legítimos, ponderados frente a sus derechos. En las versiones que incluyen la actualización de privacidad, la configuración remota y los experimentos son opcionales y se basan en el consentimiento, tal como se indica más arriba; no los consideramos necesarios para utilizar la App.</li>
        <li><strong>Soporte:</strong> Responder a su solicitud sobre la app o la suscripción es necesario para ayudarle en virtud de nuestro contrato; el resto de la correspondencia se basa en nuestro interés legítimo en responder preguntas. Conservamos registros cuando es necesario para cumplir obligaciones legales o atender reclamaciones legales.</li>
      </ul>

      <h3>4.2 Lugares de tratamiento y garantías para las transferencias</h3>
      <p>
        Vertex Horizon Inc. tiene su sede en Estados Unidos. Nuestro contacto de privacidad y de soporte se encuentra en
        Estados Unidos; los proveedores de correo electrónico pueden tratar los mensajes en otros países.
        RevenueCat, Inc. presta nuestros servicios de compras y de derechos de acceso en
        Estados Unidos. Su fototeca y su base de datos local de viajes no se suben a nuestros sistemas ni a
        RevenueCat como parte de estos servicios.
      </p>
      <p>
        Cuando los diagnósticos de Sentry están activados, los informes se almacenan en Estados Unidos. Las filiales de Sentry
        dedicadas al servicio y al soporte técnico también pueden tratar la información pertinente en Austria,
        Canadá y los Países Bajos. Functional Software, Inc., que opera con el nombre comercial Sentry, participa actualmente
        en el <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Marco de Privacidad de Datos Suiza-EE. UU. (Swiss–U.S. Data Privacy Framework)</a> para el tratamiento cubierto en EE. UU.
        Nuestro acuerdo de tratamiento de datos con Sentry incluye cláusulas contractuales tipo adaptadas al derecho
        suizo como mecanismo subsidiario cuando dicho marco no cubra una transferencia.
      </p>
      {/* 审校：§4.2 —— “restricted transfers” 是英国 / 瑞士法语境的概念，西语版 RGPD 没有对应固定术语，直译为 «transferencias restringidas»；“standard contractual clauses” 用欧盟委员会 2021/914 号决定西语版的 «cláusulas contractuales tipo»。请确认瑞士语境下的措辞。 */}
      <p>
        Las transferencias cubiertas desde Suiza a{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> en Estados Unidos se basan en el Marco de Privacidad de Datos Suiza-EE. UU.
        Las transferencias restringidas desde Suiza a Backblaze, Inc. y RevenueCat, Inc. están sujetas a las cláusulas
        contractuales tipo de la Comisión Europea, con adaptaciones suizas, incorporadas, respectivamente, en el{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">anexo de tratamiento de datos de Backblaze</a> y en el{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">anexo de tratamiento de datos de RevenueCat</a>.
        Estos mecanismos no significan que todos los lugares de tratamiento estén cubiertos por el marco estadounidense
        ni que Vertex Horizon Inc. esté certificada.
      </p>
      {/* 审校：§4.2 EU/EEA、英国到美国传输段为 2026-12-20 英文源新增，机翻待审。 */}
      <p>
        Cuando se aplique la normativa de protección de datos de la UE/EEE o del Reino Unido, las transferencias a
        destinatarios en Estados Unidos se acogen a las siguientes garantías. Las transferencias cubiertas a{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> (para Firebase, Google Analytics y el servicio de correo electrónico de Google Workspace que entrega nuestra correspondencia de soporte) y a{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Functional Software, Inc. (Sentry)</a> se basan en el
        Marco de Privacidad de Datos UE-EE. UU. (EU–U.S. Data Privacy Framework) y, para los datos del Reino Unido, en su
        Extensión para el Reino Unido (UK Extension). Las condiciones de tratamiento de datos que estos proveedores han
        suscrito con nosotros incluyen las cláusulas contractuales tipo de la Comisión Europea, complementadas para los
        datos del Reino Unido con la Adenda del Reino Unido sobre Transferencias Internacionales de Datos (UK International
        Data Transfer Addendum), como mecanismo subsidiario cuando dicho marco no se aplique a una transferencia.
        Las transferencias a Backblaze, Inc. para la descarga de archivos de mapas públicos están sujetas a las cláusulas
        contractuales tipo de la Comisión Europea, modificadas para los datos del Reino Unido por la Adenda del Reino Unido
        (UK Addendum), en virtud del{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">anexo de tratamiento de datos de Backblaze</a>. RevenueCat, Inc. no participa en dicho marco; las transferencias
        desde la UE/EEE a RevenueCat están sujetas a las cláusulas contractuales tipo de la Comisión Europea, y las
        transferencias desde el Reino Unido, a la Adenda del Reino Unido a dichas cláusulas, incorporadas en el{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">anexo de tratamiento de datos de RevenueCat</a>.
        Según la{' '}
        <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Política de privacidad de Apple</a>, los datos personales de las personas que se encuentran en el EEE,
        el Reino Unido y Suiza están bajo el control de Apple Distribution International Limited, en Irlanda, y las
        transferencias internacionales de Apple se rigen por cláusulas contractuales tipo. Estos mecanismos no significan
        que Vertex Horizon Inc. esté certificada en el marco del Data Privacy Framework. Su fototeca, su base de datos
        local de viajes y el tratamiento en el dispositivo mediante Foundation Models no forman parte de estas
        transferencias.
      </p>
      <p>
        Los servicios de Google implican a Google LLC en Estados Unidos y pueden implicar tratamiento en otros
        países o territorios. Google publica información específica de cada servicio sobre{' '}
        <a href="https://business.safety.google/adssubprocessors/" target="_blank" rel="noreferrer">las ubicaciones de los proveedores de Analytics</a>,{' '}
        <a href="https://firebase.google.com/support/privacy#data_storage_and_processing_locations" target="_blank" rel="noreferrer">los lugares de tratamiento globales de Firebase</a> y{' '}
        <a href="https://firebase.google.com/terms/subprocessors" target="_blank" rel="noreferrer">sus proveedores de soporte</a>, y{' '}
        <a href="https://workspace.google.com/terms/subprocessors/" target="_blank" rel="noreferrer">los países de tratamiento y de soporte de Workspace</a>.
        Esta información describe posibles ubicaciones del servicio; sus datos no se tratan necesariamente en todas las
        ubicaciones indicadas. Las ubicaciones corporativas de los proveedores de Analytics no son ubicaciones fijas de almacenamiento de datos.
        Los demás proveedores de recursos y de sitios web descritos en esta política también pueden tratar información
        de conexión fuera de su país.
        Puede ponerse en contacto con nosotros para conocer los lugares de tratamiento y las garantías específicos de cada servicio que sean pertinentes para
        su información, y solicitar una copia de las garantías aplicables cuando esté disponible, con las
        supresiones necesarias para proteger la información de otras personas y las condiciones confidenciales.
      </p>

      <h3>4.3 Conservación</h3>
      <ul>
        <li><strong>Contenido local:</strong> Se almacena hasta que usted elimine los datos locales correspondientes o elimine la App, sin perjuicio de las exportaciones independientes, las copias de seguridad del dispositivo y la desinstalación con conservación de datos descritas en §1.1. Las imágenes en caché pueden eliminarse antes.</li>
        <li><strong>Diagnóstico y análisis:</strong> La conservación depende de la configuración implementada en cada proveedor y del tiempo necesario para investigar fallos o evaluar el uso de la función correspondiente. Eliminamos o anonimizamos los registros cuando ya no son necesarios para esos fines, salvo que una obligación legal o una reclamación en curso exija conservarlos. Desactivar el uso compartido detiene el envío futuro correspondiente; no constituye una solicitud de supresión de los registros anteriores.</li>
        <li><strong>Configuración de Google Analytics:</strong> Según se verificó el 1 de octubre de 2026, la conservación de los datos de usuario y de eventos está configurada en 14 meses. El temporizador de los datos de usuario se reinicia con cada nueva actividad, por lo que los datos asociados a un identificador de usuario activo pueden conservarse durante más tiempo. Esta configuración no limita la mayoría de los informes agregados estándar ni las copias independientes en otros servicios. <a href="https://support.google.com/analytics/answer/7667196?hl=en" target="_blank" rel="noreferrer">Google explica estos límites</a>. Cambiar una preferencia de uso compartido no elimina por sí mismo estos registros anteriores.</li>
        <li><strong>Registros de compra:</strong> Se conservan en la medida necesaria para proporcionar y restaurar los derechos de acceso y gestionar reembolsos o disputas, así como durante cualquier plazo legal de conservación de registros aplicable. La conservación de los registros de pago propios de Apple la determina Apple.</li>
        <li><strong>Soporte:</strong> Se conservan mientras se resuelve su solicitud y cualquier seguimiento necesario, y después se eliminan cuando ya no son necesarios, salvo los registros exigidos por obligaciones legales o reclamaciones.</li>
      </ul>
      <p>
        No prometemos un único plazo de conservación para todos los sistemas de los proveedores. Póngase en contacto con nosotros para conocer la
        configuración vigente o para solicitar la supresión de los registros que le conciernen. Las copias en los sistemas de copia de seguridad
        de los proveedores pueden permanecer hasta que se completen los ciclos normales de eliminación de dichos sistemas; las excepciones legales de
        conservación se explicarán cuando se apliquen a su solicitud.
      </p>

      <OptionalTransferDetails language="es" />

      <h2>5. Compras dentro de la app (Mapvoy Pro)</h2>
      <p>
        Mapvoy ofrece productos de suscripción («Mapvoy Pro»). Las transacciones de suscripción las gestiona Apple.
        RevenueCat trata el historial de transacciones, el estado de la suscripción y los identificadores de la app descritos en §2.4.
        No vemos su Cuenta de Apple, su método de pago ni su dirección de facturación.
      </p>
      {/* 审校：§5 —— iOS 系统路径按 Apple 西班牙西语 iOS 写作 «Ajustes → [su nombre] → Suscripciones»；拉美西语 iOS 第一步叫 «Configuración»。请决定是否并列两种叫法。 */}
      <p>Para gestionar o cancelar su suscripción:</p>
      <ol>
        <li>Abra la app Ajustes en su iPhone</li>
        <li>Toque su nombre en la parte superior</li>
        <li>Toque <strong>Suscripciones</strong></li>
        <li>Seleccione Mapvoy</li>
      </ol>
      {/* 审校：§5 —— “mandatory consumer rights” 译为 «derechos imperativos de los consumidores»（西班牙 TRLGDCU 语境常说 derechos irrenunciables / normas imperativas）；拉美读者更熟悉 «derechos irrenunciables». Apple 支持链接 support.apple.com/HT202039 换成西班牙区 /es-es/ 路径；拉美可用 /es-mx/ 或 /es-419/，请决定用哪一个。 */}
      <p>
        El proceso de reembolso de Apple se aplica sin limitar los derechos imperativos de los consumidores.
        Consulte <a href="https://support.apple.com/es-es/HT202039" target="_blank" rel="noreferrer">Suscripciones de Apple</a>.
      </p>

      <h2>6. Privacidad de los menores</h2>
      <p>
        Mapvoy no está dirigida a menores de 13 años. Si cree que un menor nos ha proporcionado información
        personal, póngase en contacto con nosotros para que podamos investigar y atender la solicitud.
      </p>
      <p>
        La normativa local puede establecer una edad más alta para consentir de forma autónoma el uso compartido opcional de datos.
        En las versiones que incluyen la confirmación regional de uso compartido, al activar los análisis de uso o
        los informes de fallos se le pide que confirme que puede dar su consentimiento por su cuenta según la normativa del lugar donde
        reside. Si no puede confirmarlo, mantenga desactivado ese uso compartido; las funciones básicas locales siguen disponibles.
        La declaración solo registra en su dispositivo la versión del aviso y la hora. No recopila
        su fecha de nacimiento ni su país, no se envía a ningún servicio de análisis y no constituye una prueba verificada de edad
        ni de autorización parental. Una preferencia de uso compartido guardada anteriormente no se considera una nueva declaración.
      </p>
      {/* 审校：§6 —— 英文源列出的独立同意年龄不含西班牙（LOPDGDD 第 7 条为 14 岁），也不含拉美国家；按任务规则照译、未补充。若西语版面向西班牙读者发布，建议法务决定是否先在英文源中补上西班牙。 */}
      <p>
        Para este uso compartido opcional, la edad para consentir por cuenta propia es de 13 años en Suecia, Finlandia y Portugal;
        de 14 años en Austria e Italia; de 15 años en Dinamarca y Chequia; y de 16 años en Alemania y los Países Bajos. Por debajo de esa edad, mantenga desactivado el uso compartido opcional.
        Estos umbrales no elevan la edad para usar las funciones locales de Mapvoy. Siempre puede
        desactivar el uso compartido; los umbrales no le impiden ponerse en contacto con nosotros para retirar su consentimiento
        o preguntar por sus derechos de privacidad.
      </p>

      <h2>7. Sus derechos</h2>
      <p>
        Puede gestionar los datos locales de la app y las preferencias de uso compartido en su dispositivo. Para preguntas o solicitudes
        sobre la información que tratamos nosotros o que los proveedores tratan por cuenta nuestra, póngase en contacto con nosotros en la dirección que figura a continuación.
        Según la legislación aplicable, puede solicitar el acceso, la rectificación, la supresión, la limitación del tratamiento o la
        portabilidad, oponerse al tratamiento basado en el interés legítimo y retirar su consentimiento sin que ello afecte a
        la licitud del tratamiento anterior. Estos derechos tienen límites legales, que le explicaremos
        si son aplicables. No tomamos decisiones sobre usted basadas únicamente en el tratamiento automatizado que produzcan
        efectos jurídicos o le afecten significativamente de modo similar.
      </p>
      <ul>
        <li><strong>Datos locales:</strong> Sus viajes guardados están disponibles dentro de Mapvoy. No conservamos una copia remota de su fototeca ni de su base de datos de viajes y no podemos eliminar estos registros locales desde un servidor. Gestiónelos en su dispositivo con los controles que se indican a continuación.</li>
        <li><strong>Supresión:</strong> Utilice Ajustes → Datos para los controles locales, o elimine la App. Desinstalar la App conserva los datos. Ninguna de las dos acciones elimina las fotos, las exportaciones o copias de seguridad externas, las suscripciones de Apple, los registros de compra ni los diagnósticos ya recibidos por los proveedores. Las solicitudes que nos dirija se refieren únicamente a los registros que realmente conservamos o que los proveedores tratan por cuenta nuestra, como la correspondencia de soporte, los registros de compra o los diagnósticos. Las atendemos conforme a los derechos y a las obligaciones de conservación aplicables; le explicaremos si no conservamos ningún registro coincidente o si se aplica una obligación legal de conservación. Las solicitudes relativas a la cuenta o a los pagos de Apple también pueden dirigirse a Apple.</li>
        <li><strong>Exportación:</strong> Ajustes → Datos → Exportar datos ofrece determinados datos en formato JSON, CSV o GPX. Estos archivos no son una copia de seguridad completa y restaurable y no incluyen los archivos de fotos originales ni todas las ediciones/configuraciones. En las versiones que incluyen la actualización de privacidad, la función independiente Copia de seguridad y restauración conserva los registros personales que admite; no copia los archivos originales de Fotos ni todas las preferencias.</li>
        <li><strong>Controles de uso compartido:</strong> Ajustes → Privacidad y seguridad → Compartir análisis de uso / Compartir informes de fallos. Desactivarlos detiene el uso compartido correspondiente; no borra los informes recibidos anteriormente.</li>
      </ul>
      {/* 审校：§7 —— “one calendar month” 译为西班牙常用的 «un mes natural»；拉美通常说 «un mes calendario»。两者同义，请决定是否改为更中性的写法或并列。 */}
      <p>
        Respondemos a las solicitudes de ejercicio de derechos de la UE o del Reino Unido sin dilación indebida y, por lo general, en el plazo de un mes
        natural. Cuando la ley permita una prórroga por la complejidad o el número de solicitudes, podemos prorrogar el plazo
        hasta dos meses más y le explicaremos el motivo dentro del primer mes. Podemos pedirle
        información proporcionada para verificar su identidad o identificar los registros de instalación correspondientes. No envíe por correo electrónico
        su fototeca ni su historial completo de ubicaciones solo para presentar una solicitud.
      </p>
      {/* 审校：§7 —— 英文源写「可用英语或法语联系我们」，照译。西语版发布后是否承诺接受西班牙语来信，属法务与运营决定，未擅自添加。 */}
      <p>
        Para las solicitudes de acceso y rectificación en Canadá, respondemos dentro del plazo exigido por la
        ley federal o provincial aplicable, normalmente 30 días. Para las solicitudes de acceso y rectificación
        de Quebec, respondemos por escrito en un plazo de 30 días. Le explicamos cualquier denegación y el procedimiento
        de revisión disponible. Solo se aplica una prórroga cuando la ley pertinente lo permite y le enviamos
        la notificación exigida. Puede ponerse en contacto con nosotros en inglés o en francés.
      </p>
      {/* 审校：§7、§10 —— “privacy officer” 译为 «oficial de privacidad»：刻意避开 «delegado de protección de datos»（RGPD 第 37 条的 DPD/DPO，英文源并未声称已指定）以及 «responsable» / «encargado»（RGPD 中分别指控制者和处理者）。拉美较常见此说法，西班牙读者可能更习惯 «responsable de privacidad»，但该词易与 responsable del tratamiento 混淆。 */}
      <p>
        Para presentar una queja sobre privacidad, incluso desde Quebec, escriba por correo electrónico a nuestro oficial de privacidad a la
        dirección que figura a continuación y describa su inquietud. Investigamos el asunto de forma adecuada, le mantenemos al tanto
        de los avances y le comunicamos el resultado sin dilación indebida. Para las quejas sobre protección de datos
        en el Reino Unido, acusamos recibo en un plazo de 30 días. No se requiere ningún formulario especial ni servicio de pago.
      </p>
      {/* 审校：§7 —— 投诉机构清单照英文源，未加入西班牙 AEPD 或拉美各国数据保护机关；“data-protection authority” 译为一般说法 «autoridad de protección de datos»，未写成 RGPD 的 «autoridad de control»。若西语版面向西班牙 / 拉美发布，是否在英文源补充当地机关由法务决定。 */}
      <p>
        Puede presentar una reclamación ante la autoridad de protección de datos de su lugar de residencia o ejercer una acción judicial. En el Reino Unido,
        diríjase a la <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">Information Commissioner’s Office</a>;
        en Irlanda, a la <a href="https://www.dataprotection.ie/en/individuals/exercising-your-rights/complaints-handling-investigations-and-enforcement-individuals" target="_blank" rel="noreferrer">Data Protection Commission</a>.
        También puede dirigirse a la <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer">CNIL (Francia)</a>,{' '}
        la <a href="https://cnpd.public.lu/en/particuliers/faire-valoir/formulaire-plainte.html" target="_blank" rel="noreferrer">CNPD (Luxemburgo)</a>,{' '}
        el <a href="https://idpc.org.mt/for-individuals/" target="_blank" rel="noreferrer">IDPC (Malta)</a>,{' '}
        el <a href="https://www.edoeb.admin.ch/en" target="_blank" rel="noreferrer">FDPIC (Suiza)</a> o la autoridad canadiense federal o provincial competente.
        No tiene que renunciar a esos derechos para ponerse primero en contacto con nosotros.
      </p>
      <p>
        Para preguntas: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <p>
        Para las solicitudes de acceso o rectificación en virtud de la Privacy Act de Nueva Zelanda, adoptaremos nuestra decisión y se la notificaremos
        tan pronto como sea razonablemente posible y en un plazo de 20 días hábiles, salvo que se aplique una
        prórroga legal. Si prorrogamos este plazo, se lo notificaremos dentro de esos 20 días hábiles,
        le explicaremos el motivo y el nuevo plazo, y le indicaremos cómo presentar una queja ante el{' '}
        <a href="https://www.privacy.org.nz/your-rights/making-a-complaint/" target="_blank" rel="noreferrer">Privacy Commissioner de Nueva Zelanda</a>.
      </p>
      <h2>8. Seguridad de los datos</h2>
      <ul>
        <li>Sus fotos, ubicaciones y datos de viajes se almacenan en su dispositivo, protegidos por el aislamiento de entorno (sandbox) de iOS.</li>
        <li>Todo el tráfico de red que realiza Mapvoy utiliza HTTPS/TLS.</li>
        <li>Limitamos el uso compartido fuera del dispositivo a los fines descritos anteriormente. Ningún método de almacenamiento o transmisión está exento de riesgos. Mantenga seguros su dispositivo, sus copias de seguridad y los registros de ubicación exportados, y revise el destino antes de compartir.</li>
      </ul>

      <h2>9. Cambios en esta política</h2>
      <p>
        Podemos actualizar esta Política de privacidad. La fecha de «Última actualización» que figura al principio reflejará el cambio más reciente.
        Los cambios sustanciales se comunicarán mediante un aviso dentro de la app.
      </p>

      <h2>10. Contacto</h2>
      <p>
        Nuestro oficial de privacidad atiende las preguntas y solicitudes sobre protección de datos, incluidas las procedentes de
        Singapur. Puede ponerse en contacto con esa persona en <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      {/* 审校：§10 —— “Controller” 译为 RGPD 术语 «Responsable del tratamiento»；公司名、地址、电话、特拉华注册机关名称与人名按规则保留原文，职务 “President and Chief Executive Officer” 译为 presidente y director ejecutivo 并附英文原称。 */}
      <p>
        <strong>Correo electrónico:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Responsable del tratamiento:</strong> Vertex Horizon Inc.<br />
        <strong>Dirección postal:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Teléfono de la empresa:</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        Constituida en Delaware, Estados Unidos, el 17 de febrero de 2026. Autoridad de registro:
        Delaware Secretary of State, Division of Corporations. Número de expediente en Delaware: 10514361.
        Representada por Guikai Huang, presidente y director ejecutivo (President and Chief Executive Officer).
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/terms/es')} navigate={navigate}>Condiciones de uso</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Soporte</NavLink>
        </span>
      </div>
    </article>
  )
}
