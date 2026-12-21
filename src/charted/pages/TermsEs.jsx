import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：西班牙语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）。
 *
 * 发布条件：当地法务审校通过、删除页面顶部的 LegalDraftNotice、并把 routeMetadata 里本页的 draft 改为 false 之后才算发布。
 * 英文版是事实与义务的权威来源；本页只是它的译本，不增删、不改写法律实质，也不按目标国家补充本地条款
 * （德奥撤回权、法国保证说明等针对其他国家的段落照译保留）。
 *
 * 语言口径：中性国际西语，同时供西班牙（es-ES）与拉美（es-419）读者使用；称呼用 usted，不用 vosotros / vos 与地区口语。
 * App 界面名称取 es 列；es-419 不同处与查不到的界面名见审校注释。
 */
export default function TermsEs({ navigate }) {
  return (
    <article className="c-doc" lang="es">
      <header>
        <h1>Condiciones de uso</h1>
        <div className="c-doc-meta">
          <span><strong>Última actualización:</strong> 2 de noviembre de 2026</span>
          <span><strong>Fecha de entrada en vigor:</strong> 1 de octubre de 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/terms">Borrador de traducción automática pendiente de revisión jurídica; aún no está en vigor. Por ahora se aplica la versión en inglés.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Nombre de la App:</strong> Mapvoy. El proveedor es Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="terms" current="termsEs" navigate={navigate} />
      {/* 审校：开头段 —— “Standard EULA” 译为 Apple 西语文件的名称 «Contrato de licencia de usuario final estándar» 并保留英文原名，后文简称 «Standard EULA»；“Custom EULA” 同样保留英文并附译文。“rights or remedies” 译为 «derechos o recursos»（recurso = 法律救济）。 */}
      <p>
        El proveedor de Mapvoy es <strong>Vertex Horizon Inc.</strong> Estas condiciones describen nuestra App y
        lo relativo a sus compras y a su soporte. Su licencia de la App se rige por el{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noreferrer">Contrato de licencia de usuario final estándar (Standard EULA)</a> de Apple.
        Esta página es un aviso complementario, no una licencia de software independiente ni un EULA personalizado (Custom EULA).
        Nada de lo aquí dispuesto elimina derechos o recursos que la legislación aplicable no nos permite excluir.
      </p>
      <p>
        <strong>Nota sobre versiones:</strong> Las funciones y los controles de privacidad pueden variar entre las versiones instaladas. Consulte la
        información correspondiente a la versión de la app que tenga instalada y la Política de privacidad. La publicación de estas condiciones
        no modifica el funcionamiento de una app instalada más antigua ni modifica con carácter retroactivo una compra existente.
      </p>

      {/* 审校：开头语言段 —— 按任务规则照译「本告知与隐私政策提供英文版和法文版，购买前可查看法文版；选择英文不放弃任何强制性语言权利」，未改成「也提供西班牙语版」。西语版审校通过并发布后，这一段是否以及如何改写（例如声明西语版可得、以哪个版本为准），属于法务审校项；西班牙 TRLGDCU 与部分拉美消费者法对西语合同文本另有要求，请一并判断。 */}
      <p>
        Las versiones en inglés y en francés de este aviso y de nuestra Política de privacidad están disponibles sin
        cargo adicional. Puede consultar la versión en francés antes de realizar una compra. App Store
        muestra el importe, el periodo de facturación, la oferta y las condiciones de la transacción de Apple en el momento de la compra.
        Elegir el inglés no supone renunciar a ningún derecho lingüístico imperativo.
      </p>

      <h2>1. Requisitos y uso responsable</h2>
      {/* 审校：§1 —— “parent or guardian” 译为 «su padre, su madre o su tutor»（中性列举，避免 tutor legal 在两地含义差异）；“age required to enter into a contract” 照译为 «la edad exigida para celebrar un contrato»，未写具体年龄。 */}
      <p>
        Mapvoy está destinada a personas de 13 años o más. Si no tiene la edad exigida para celebrar
        un contrato o realizar una compra en su lugar de residencia, obtenga el permiso y la ayuda de su padre, su madre
        o su tutor. Esta indicación de edad no constituye una verificación de edad ni un servicio de consentimiento
        parental. Mapvoy no está diseñada como un servicio para niños. Un padre, una madre o un tutor puede ponerse en contacto con
        nosotros en relación con la información de un menor, tal como se explica en nuestra Política de privacidad.
      </p>
      <p>
        Utilice Mapvoy de forma lícita y respete los derechos de terceros al importar, exportar o compartir
        contenido. El uso del software y las restricciones de su licencia se establecen en el Standard EULA,
        sin perjuicio de la legislación aplicable y de las licencias de los componentes de terceros incluidos.
      </p>

      <h2>2. Su contenido y los límites de la App</h2>
      <p>
        Usted conserva los derechos que tenga sobre sus fotos y demás contenido. No adquirimos la propiedad
        de su contenido local por el mero hecho de que utilice Mapvoy. Mapvoy lee las fechas y ubicaciones de las fotos,
        muestra imágenes y las analiza en su dispositivo para organizar los registros de viaje. No
        modifica los originales de Fotos de Apple ni sube su fototeca ni su base de datos local de viajes a
        nuestros servidores ni a un servicio de IA en la nube. Fotos de Apple puede descargar imágenes de iCloud cuando sea necesario.
        Los servicios de red dan soporte a las compras, a los mapas y direcciones solicitados, a la configuración de la App y al
        envío de datos técnicos, según se describe en nuestra{' '}
        <NavLink to={productPath('/privacy/es')} navigate={navigate}>Política de privacidad</NavLink>,
        incluidas las opciones y los límites de la versión instalada. Usted controla las exportaciones y el uso compartido
        que inicie. Las solicitudes sobre registros que realmente conservamos o que los proveedores tratan por cuenta nuestra
        se atienden según se describe en la Política de privacidad.
      </p>
      <p>
        Los registros, los lugares detectados, las estimaciones de distancia en línea recta, los límites de los mapas y el texto
        generado pueden ser incompletos o inexactos. No constituyen prueba de una ruta medida, de la entrada en un
        lugar ni de una frontera política o legal. Revise el contenido generado antes de compartirlo.
        Mapvoy no está pensada para la navegación, la respuesta a emergencias, el cruce de fronteras ni la determinación de la
        jurisdicción legal.
      </p>
      <p>
        El texto generativo de los viajes requiere iOS 26 o posterior y que Apple Intelligence esté disponible en su
        dispositivo, lo que incluye un dispositivo, un idioma y una región compatibles, así como los modelos listos. Cuando no está disponible,
        Mapvoy utiliza resúmenes locales basados en plantillas. Comprar Pro no activa Apple Intelligence.
      </p>
      <p>
        La función Exportar datos genera determinados registros en formato JSON, CSV o GPX. No incluye los originales de las fotos
        ni todas las ediciones/configuraciones y no puede importarse para restaurar Mapvoy. Cuando esté disponible en la versión instalada, la función independiente Copia de seguridad y
        restauración conserva los registros personales indicados en un archivo JSON sin cifrar y
        requiere una biblioteca de Mapvoy vacía para la restauración; no recupera los originales de las fotos,
        todas las preferencias ni las compras. Guarde los archivos exportados en un lugar de confianza. Eliminar los registros
        locales o la App no elimina las exportaciones ni las copias de seguridad guardadas en otro lugar, los originales de Fotos de Apple,
        los registros de compra ni los informes ya recibidos por los proveedores.
      </p>

      <h2>3. Compras de Mapvoy Pro</h2>
      {/* 审校：§3 —— “storefront” 译为 «tienda» （App Store 所在国家 / 地区的店面）；“offer code / gift offer code” 译为 «código de oferta de regalo»，“redemption” 译为 «canje»。 */}
      <p>
        Los planes mensual y anual son suscripciones de renovación automática. La versión 1.1.1 muestra los precios
        devueltos por App Store en la moneda de su tienda, sin sustituirlos por un precio fijo
        en dólares estadounidenses cuando el precio no está disponible. La confirmación de compra de Apple muestra el
        importe, el periodo de facturación y la oferta aplicables. Un importe anual dividido entre doce es solo una
        comparación: la suscripción anual se factura anualmente.
      </p>
      <p>
        Los precios actuales del catálogo y las comparaciones de ahorro pueden diferir de las condiciones reales de renovación
        de un suscriptor existente. Consulte los ajustes de suscripción de Apple para conocer su próximo cargo. Los cambios de precio
        se rigen por los requisitos de aviso y de consentimiento de Apple aplicables a su suscripción y a su tienda.
      </p>
      <p>
        Solo se ofrece una prueba gratuita introductoria si StoreKit determina que usted cumple los requisitos de la
        oferta mostrada. No se promete una prueba a todos los usuarios nuevos. Revise la confirmación de Apple y el
        plazo de cancelación. Apple recomienda cancelar una prueba al menos 24 horas antes de que finalice
        si no desea que se renueve. Tras una oferta, la suscripción se renueva en las condiciones que muestre Apple,
        salvo que se cancele. Las normas de cancelación específicas de cada país y los derechos imperativos siguen
        siendo aplicables.
      </p>
      <p>
        El acceso de por vida no se ofrece como plan público de compra directa. Los códigos de oferta de regalo válidos pueden
        otorgar acceso de por vida u otro acceso Pro cuando se ofrezcan; la confirmación del canje determina
        la oferta, el cargo que corresponda y su duración. La membresía de por vida no se renueva por sí misma.
        Canjearla no cancela una suscripción mensual o anual existente e independiente.
      </p>

      <h2>4. Gestionar, cancelar, restaurar o solicitar un reembolso</h2>
      {/* 审校：§4 —— App 菜单名 “Your Mapvoy Pro” 与 “Manage or Cancel Subscription” 在 App 西语字符串表中查不到（当前 App 的会员页标题为 «Mapvoy Pro»，按钮为 «Gestionar suscripción»），按规则保留英文原名并加引号。英文源这里描述的是 1.1.1 版界面，西语界面晚于该版本上线，请确认是否改为现行界面名。«Ajustes → Perfil» 中的 Ajustes 在 es-419 界面叫 «Configuración»；iOS 系统路径 «Ajustes del iPhone → su nombre → Suscripciones» 在拉美西语 iOS 中第一步同样叫 «Configuración»。“Apple Account” 用 Apple 西语官方叫法 «Cuenta de Apple»；“offloading” 译为 iOS 西语的 «desinstalar»（保留数据），与 «eliminar» 区分。 */}
      <p>
        En la versión 1.1.1, abra Ajustes → Perfil → «Your Mapvoy Pro» → «Manage or Cancel Subscription»
        para abrir directamente el panel de gestión de Apple. También puede abrir Ajustes del iPhone → su
        nombre → Suscripciones → Mapvoy y seguir las instrucciones de cancelación de Apple. Utilice la
        Cuenta de Apple asociada a la compra. El fin del acceso lo indica Apple y puede
        depender de la oferta y de su región. Eliminar o desinstalar Mapvoy, borrar los datos locales
        o canjear un regalo no cancela una suscripción existente. Consulte las{' '}
        <a href="https://support.apple.com/es-es/118428" target="_blank" rel="noreferrer">instrucciones de cancelación</a> de Apple.
      </p>
      <p>
        Utilice Restaurar compras en la App para recuperar los derechos de acceso disponibles vinculados a su compra
        en Apple. Restaurar las compras no restaura su base de datos local de viajes ni los archivos de copia de seguridad
        externos.
      </p>
      {/* 审校：§4 —— Apple 支持链接 support.apple.com/en-us/118428 与 /118223 换成西班牙区 /es-es/ 路径；面向拉美可用 /es-mx/ 或 /es-419/，请决定。reportaproblem.apple.com 按规则不变。“statutory withdrawal” 译为西班牙与欧盟法用语 «desistimiento»；墨西哥 LFPC 对应概念称 «revocación»，本段只涉及法定权利的一般表述，按欧盟用语保留。 */}
      <p>
        Para una compra facturada por Apple, solicite un reembolso en{' '}
        <a href="https://reportaproblem.apple.com" target="_blank" rel="noreferrer">reportaproblem.apple.com</a>.
        El proceso de reembolso de Apple no sustituye ni limita ningún derecho legal de desistimiento,
        cancelación o reembolso, ni ningún otro recurso que pueda corresponderle. Póngase en contacto con nosotros si necesita ayuda con
        la App o con una solicitud relativa a sus derechos como consumidor. No garantizamos que todas las solicitudes den derecho a
        un reembolso. Consulte la{' '}
        <a href="https://support.apple.com/es-es/118223" target="_blank" rel="noreferrer">información sobre reembolsos</a> de Apple.
      </p>

      <p>
        <strong>Alemania y Austria — derecho legal de desistimiento:</strong> Para las compras facturadas por Apple,
        las condiciones vigentes de Apple describen una opción de desistimiento de la transacción en el historial de compras de su Cuenta de Apple.
        Cuando se aplique un derecho de desistimiento, seleccione el pedido, elija esa opción
        y siga los pasos de confirmación; Apple indica que envía un acuse de recibo por correo electrónico.
        Esto es independiente de la cancelación de la renovación de la suscripción. Los plazos y condiciones aplicables,
        incluida cualquier pérdida válida del derecho por la entrega digital inmediata, se explican en las{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/de/terms.html" target="_blank" rel="noreferrer">condiciones alemanas</a>{' '}
        y en las{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/at/terms.html" target="_blank" rel="noreferrer">condiciones austriacas</a> de Apple.
        Póngase en contacto con nosotros para obtener soporte de la App o resolver dudas sobre sus derechos imperativos.
      </p>

      <h2>5. Derechos imperativos y cambios</h2>
      {/* 审校：§5 —— “mandatory consumer protections / rights” 译为 «imperativos»（西班牙法常用；拉美读者更熟悉 «irrenunciables»）。“exclusive California forum” 译为 «fuero exclusivo en California»：fuero 在西班牙与墨西哥均指管辖法院，但部分拉美国家更常说 «jurisdicción exclusiva»；“statutory dispute process” 译为 «procedimiento legal de resolución de litigios»。请确认两地读者都能正确理解。 */}
      <p>
        Se aplican las protecciones, garantías y recursos imperativos de los consumidores. Esto incluye los derechos previstos en
        la legislación aplicable de la UE o del Reino Unido y en las leyes de protección del consumidor de Australia y Nueva Zelanda, cuando corresponda, así como los
        derechos reconocidos en otros lugares que no puedan excluirse legalmente. Nada de lo aquí dispuesto impone un fuero exclusivo
        en California, supone una renuncia a esos derechos ni elimina el derecho a acudir a los tribunales locales competentes
        o a un procedimiento legal de resolución de litigios.
      </p>
      <p>
        Procuramos mantener la App, pero no podemos prometer que el texto generado, los datos cartográficos de terceros
        o todas las funciones estén siempre disponibles o libres de errores. Las garantías y obligaciones aplicables
        siguen siendo de aplicación. Las disposiciones sobre la licencia de software del Standard EULA siguen sujetas a sus propios términos
        y a la legislación local imperativa; este aviso complementario no crea ninguna exclusión general adicional de garantías
        ni ningún límite de responsabilidad.
      </p>
      <p>
        Si las condiciones o las funciones de pago cambian de forma sustancial, le avisaremos de forma adecuada y obtendremos
        su conformidad cuando sea necesario. Una fecha publicada no modifica por sí sola las condiciones de compra existentes
        ni constituye consentimiento para un tratamiento adicional de datos personales.
      </p>
      {/* 审校：§5 —— 指向法语条款 §5.1 的链接文字 «conditions en français» 保持法语原文（链接目标就是法语页，lang="fr"），未译成西语；“statutory guarantee notice” 译为 «aviso de garantía legal»。 */}
      <p>
        Para las suscripciones Pro mensuales y anuales a las que se aplique la legislación francesa de consumo, consulte el
        aviso de garantía legal de la sección 5.1 de las{' '}
        <NavLink to={productPath('/terms/fr')} navigate={navigate} hrefLang="fr" lang="fr">conditions en français</NavLink>.
        El aviso no acorta el acceso otorgado mediante un código de regalo. Puede ponerse en contacto con Vertex Horizon Inc.
        mediante los datos que figuran a continuación para solicitudes de garantía relacionadas con la app; los procedimientos de compra y de reembolso
        facturados por Apple siguen disponibles según se describe en la sección 4.
      </p>

      <h2>6. Contacto y avisos de terceros</h2>
      <p><strong>Vertex Horizon Inc.</strong></p>
      <p>
        <strong>Correo electrónico:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Dirección postal:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Teléfono de la empresa:</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        Constituida en Delaware, Estados Unidos, el 17 de febrero de 2026. Autoridad de registro:
        Delaware Secretary of State, Division of Corporations. Número de expediente en Delaware: 10514361.
        Representada por Guikai Huang, presidente y director ejecutivo (President and Chief Executive Officer).
      </p>
      <p>
        Consulte Ajustes → Acerca de → Avisos de terceros en la App para ver las licencias y las atribuciones de los componentes
        y recursos incluidos. El uso de esos recursos no implica el respaldo de sus
        creadores.
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/privacy/es')} navigate={navigate}>Política de privacidad</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Soporte</NavLink>
        </span>
      </div>
    </article>
  )
}
