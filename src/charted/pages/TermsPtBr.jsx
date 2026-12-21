/**
 * 待法务审校，未生效：巴西葡萄牙语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）。
 *
 * 发布条件：巴西法律（CDC / LGPD / ECA Digital）审校通过、删除页面顶部的 LegalDraftNotice、
 * routeMetadata 里本页 draft 改为 false 之后才算发布；在此之前本页不生效。
 * 英文 Terms.jsx 是事实与义务的权威来源；本页逐句翻译，不增删、不按巴西法「本地化」法律实质，
 * 德国/奥地利撤回权、法国保证、澳新消费者法等针对其他国家的段落照译保留。
 * 术语：“withdrawal (right)” 译 direito de arrependimento（CDC 用语，仅用于原文说撤回权之处）；
 * 消费者法上的 “provider” 译 fornecedor；个人数据相关沿用 LGPD 用语。
 * 界面名称取 App 的 pt（巴西葡语）文案；iOS 系统路径取 Apple 巴西葡语 iOS 的官方叫法。
 * `{/* 审校：… *\/}` 注释是交给法务的审校项。
 */
import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

export default function TermsPtBr({ navigate }) {
  return (
    <article className="c-doc" lang="pt-BR">
      <header>
        <h1>Termos de Uso</h1>
        <div className="c-doc-meta">
          <span><strong>Última atualização:</strong> 2 de novembro de 2026</span>
          <span><strong>Data de vigência:</strong> 1º de outubro de 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/terms">Rascunho de tradução automática, pendente de revisão jurídica e ainda não vigente; atualmente se aplica a versão em inglês.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Nome do app:</strong> Mapvoy. O fornecedor é a Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="terms" current="termsPtBr" navigate={navigate} />
      {/* 审校：开头段 — “Standard EULA” 保留 Apple 英文名并括注葡语说明（Apple 该 EULA 仅有英文链接）；“remedies” 译为「meios de reparação」。 */}
      <p>
        O Mapvoy é fornecido pela <strong>Vertex Horizon Inc.</strong> Estes termos descrevem nosso App e
        suas condições de compra e de suporte. Sua licença para o App é regida pelo{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noreferrer">Standard EULA</a> (Contrato de Licença de Usuário Final padrão) da Apple.
        Esta página é um aviso complementar, não uma licença de software separada nem um Custom EULA.
        Nada aqui remove direitos ou meios de reparação que a legislação aplicável não nos permita excluir.
      </p>
      {/* 审校：版本说明 — 巴西葡语界面自 App 1.3.1 才提供；§4 中针对 1.1.1 的菜单路径，用户在该版本实际看到的是英文界面（见 §4 注释）。 */}
      <p>
        <strong>Nota sobre versões:</strong> Os recursos e os controles de privacidade podem ser diferentes entre as versões instaladas. Consulte as
        informações referentes à versão do app instalada e a Política de Privacidade. A publicação destes termos não
        altera o funcionamento de um app mais antigo já instalado nem altera retroativamente uma compra existente.
      </p>

      {/* 审校：此段按要求照译「英文与法文版本可免费获取、购买前可查看法文版」，未改为「葡语版本可得」。巴西 CDC art. 31 要求向消费者提供的信息使用葡萄牙语，CDC art. 46 规定消费者未能事先知悉内容的合同条款不约束消费者；葡语版发布后此段是否需要改写为「葡语版本可得 / 购买前可查看葡语版」，以及「选择英文不放弃强制语言权利」一句在巴西的表述，属法务审校项。 */}
      <p>
        As versões em inglês e em francês deste aviso e da nossa Política de Privacidade estão disponíveis sem
        custo adicional. Você pode consultar a versão em francês antes de fazer uma compra. A App Store
        apresenta o valor, o período de cobrança, a oferta e os termos de transação da Apple no momento da compra.
        Escolher o inglês não implica renúncia a nenhum direito linguístico obrigatório.
      </p>

      <h2>1. Elegibilidade e uso responsável</h2>
      {/* 审校：§1 原文以 13 岁为使用门槛，照译。巴西法下：民法典 16 岁以下为 absolutamente incapaz、16–18 岁为 relativamente incapaz，订立合同/购买需由父母或监护人 representação / assistência；ECA 以未满 12 岁为 criança；LGPD art. 14 与 ECA Digital（Lei 15.211/2025）对未成年人数据与数字服务另有要求（家长同意、默认高保护等）。“obtain permission and assistance” 译为「permissão e assistência」，assistência 恰好也是民法上辅助相对无行为能力人的用语，请确认是否妥当。是否需在英文源补写巴西段落，属法务决定。 */}
      <p>
        O Mapvoy é destinado a pessoas com 13 anos ou mais. Se você tiver menos do que a idade exigida para celebrar
        um contrato ou fazer uma compra no lugar onde mora, obtenha a permissão e a assistência dos seus pais ou do seu
        responsável legal. Esta declaração de idade não é uma verificação de idade nem um serviço de consentimento
        parental. O Mapvoy não foi projetado como um serviço para crianças. Os pais ou o responsável legal podem entrar em contato
        conosco sobre as informações de uma criança, conforme explicado em nossa Política de Privacidade.
      </p>
      <p>
        Use o Mapvoy de forma lícita e respeite os direitos de terceiros ao importar, exportar ou compartilhar
        conteúdo. O uso e as restrições da licença de software estão definidos no Standard EULA,
        sujeitos à legislação aplicável e às licenças dos componentes de terceiros incluídos.
      </p>

      <h2>2. Seu conteúdo e os limites do App</h2>
      <p>
        Você mantém os direitos que tem sobre suas fotos e outros conteúdos. Não adquirimos a propriedade
        do seu conteúdo local simplesmente porque você usa o Mapvoy. O Mapvoy lê as datas e os locais das fotos,
        exibe imagens e as analisa no seu dispositivo para organizar registros de viagem. Ele não
        modifica os originais no app Fotos da Apple nem envia sua Fototeca ou seu banco de dados local de viagens para
        nossos servidores ou para um serviço de IA na nuvem. O app Fotos da Apple pode baixar imagens do iCloud quando necessário.
        Os serviços de rede dão suporte a compras, mapas e endereços solicitados, configuração do App e
        compartilhamento técnico, conforme descrito em nossa{' '}
        <NavLink to={productPath('/privacy/pt-br')} navigate={navigate}>Política de Privacidade</NavLink>,
        incluindo as escolhas e os limites da versão instalada. Você controla as exportações e os compartilhamentos
        que iniciar. Solicitações sobre registros efetivamente mantidos por nós ou tratados por provedores em nosso nome
        são atendidas conforme descrito na Política de Privacidade.
      </p>
      <p>
        Os registros, os lugares detectados, as estimativas de distância em linha reta, os limites dos mapas e o texto
        gerado podem estar incompletos ou imprecisos. Eles não são prova de um trajeto medido, de entrada em um
        lugar nem de um limite político ou jurídico. Revise o conteúdo gerado antes de compartilhá-lo.
        O Mapvoy não se destina à navegação, a respostas a emergências, à travessia de fronteiras nem à determinação de
        jurisdição legal.
      </p>
      <p>
        O texto generativo de viagens exige iOS 26 ou posterior e o Apple Intelligence disponível no seu
        dispositivo, incluindo dispositivo, idioma e região compatíveis e modelos prontos. Quando não estiver disponível,
        o Mapvoy usa resumos locais baseados em templates. Comprar o Pro não ativa o Apple Intelligence.
      </p>
      <p>
        O recurso Exportar dados gera registros selecionados em JSON, CSV ou GPX. Ele não inclui os originais das fotos
        nem todas as edições/ajustes e não pode ser importado para restaurar o Mapvoy. Quando disponível na versão instalada, o recurso separado Backup e
        restauração preserva os registros pessoais nele listados em um arquivo JSON não criptografado e
        exige uma biblioteca do Mapvoy vazia para a restauração; ele não recupera os originais das fotos,
        todas as preferências nem as compras. Mantenha os arquivos exportados em um local confiável. Remover registros
        locais ou o App não remove exportações ou backups salvos em outro lugar, os originais do app Fotos da Apple,
        os registros de compras nem os relatórios já recebidos pelos provedores.
      </p>

      <h2>3. Compras do Mapvoy Pro</h2>
      <p>
        Os planos mensal e anual são assinaturas com renovação automática. A versão 1.1.1 exibe os preços
        fornecidos pela App Store na moeda da sua loja, sem substituí-los por um preço fixo em dólares
        americanos quando o preço não está disponível. A confirmação de compra da Apple mostra o
        valor, o período de cobrança e a oferta aplicáveis. Um valor anual dividido por doze serve apenas para
        comparação: a assinatura anual é cobrada anualmente.
      </p>
      <p>
        Os preços atuais do catálogo e as comparações de economia podem ser diferentes das condições reais de renovação
        de um assinante existente. Consulte os ajustes de assinatura da Apple para saber sua próxima cobrança. As alterações
        de preço seguem os requisitos de aviso e de consentimento da Apple aplicáveis à sua assinatura e à sua loja.
      </p>
      {/* 审校：§3 “free introductory trial” 译为 Apple 巴西葡语 StoreKit 用语「avaliação gratuita」。末句「各国特定的取消规则与强制权利继续适用」照译，未点名 CDC art. 49 的 7 日 direito de arrependimento 或 Decreto 7.962/2013。 */}
      <p>
        Uma avaliação gratuita introdutória só está disponível se o StoreKit identificar que você é elegível para a
        oferta exibida. Uma avaliação gratuita não é prometida a todos os novos usuários. Verifique a confirmação da Apple e o
        prazo para cancelamento. A Apple recomenda cancelar uma avaliação gratuita pelo menos 24 horas antes do término
        se você não quiser que ela seja renovada. Após uma oferta, a assinatura é renovada nas condições que a Apple
        exibe, a menos que seja cancelada. As regras de cancelamento específicas de cada país e os direitos obrigatórios continuam
        se aplicando.
      </p>
      <p>
        O acesso vitalício não é oferecido como um plano público de compra direta. Códigos de oferta de presente válidos podem
        conceder acesso vitalício ou outro acesso Pro, quando oferecidos; a confirmação do resgate determina
        a oferta, qualquer cobrança e sua duração. O plano vitalício, por si só, não é renovado.
        Resgatá-lo não cancela uma assinatura mensal ou anual separada já existente.
      </p>

      <h2>4. Gerenciar, cancelar, restaurar ou solicitar reembolso</h2>
      {/* 审校：§4 1.1.1 的菜单路径 — 「Ajustes」「Perfil」取 App 现行巴西葡语文案；“Your Mapvoy Pro”“Manage or Cancel Subscription” 在 App 文案库中没有对应条目（现行界面为「Gerenciar assinatura」），按规则保留英文原名加引号。另：1.1.1 本身没有巴西葡语界面，该版本用户看到的全是英文。iOS 路径用 Apple 巴西葡语 iOS 叫法（Ajustes → [seu nome] → Assinaturas）。“Removing or offloading” 中 offloading 译为 iOS 功能名「Desinstalar App」。 */}
      <p>
        Na versão 1.1.1, abra Ajustes → Perfil → “Your Mapvoy Pro” → “Manage or Cancel Subscription”
        para abrir diretamente o painel de gerenciamento da Apple. Você também pode abrir o app Ajustes do iPhone → seu
        nome → Assinaturas → Mapvoy e seguir as instruções de cancelamento da Apple. Use a
        Conta Apple associada à compra. O término do acesso é exibido pela Apple e pode
        depender da oferta e da sua região. Apagar o Mapvoy ou desinstalá-lo pelo recurso “Desinstalar App”, apagar os dados locais
        ou resgatar um presente não cancela uma assinatura existente. Consulte as{' '}
        <a href="https://support.apple.com/pt-br/118428" target="_blank" rel="noreferrer">instruções de cancelamento</a> da Apple.
      </p>
      <p>
        Use Restaurar compras no App para recuperar os direitos de acesso disponíveis vinculados à sua compra
        na Apple. Restaurar compras não restaura seu banco de dados local de viagens nem arquivos de
        backup externos.
      </p>
      {/* 审校：§4 “statutory withdrawal” 译为「direito legal de arrependimento」（CDC art. 49 用语），仅用于原文说 withdrawal 之处；“cancellation, refund, or other remedy” 分别译为 cancelamento、reembolso、outro meio de reparação。原文未点名巴西 CDC art. 49 的 7 日撤回权，本稿未增补；巴西 App Store 购买的撤回实际经 Apple 流程，是否需在英文源说明，请法务确认。 */}
      <p>
        Para uma compra cobrada pela Apple, solicite reembolso em{' '}
        <a href="https://reportaproblem.apple.com" target="_blank" rel="noreferrer">reportaproblem.apple.com</a>.
        O processo de reembolso da Apple não substitui nem limita qualquer direito legal de arrependimento,
        cancelamento, reembolso ou outro meio de reparação que você possa ter. Entre em contato conosco se precisar de ajuda com
        o App ou com uma solicitação relativa a direitos do consumidor. Não garantimos que toda solicitação seja elegível para
        reembolso. Consulte as{' '}
        <a href="https://support.apple.com/pt-br/118223" target="_blank" rel="noreferrer">informações sobre reembolso</a> da Apple.
      </p>

      {/* 审校：§4 德国/奥地利段 — Widerrufsrecht 译为「direito de arrependimento」，“transaction-withdrawal option” 译为「opção de arrependimento da transação」，以与 CDC 用语一致；Apple 德/奥条款链接保持不变。 */}
      <p>
        <strong>Alemanha e Áustria — direito legal de arrependimento:</strong> Para compras cobradas pela Apple,
        os termos atuais da Apple descrevem uma opção de arrependimento da transação no histórico de compras da sua Conta Apple.
        Quando houver direito de arrependimento, selecione o pedido, escolha essa opção
        e siga as etapas de confirmação; a Apple informa que envia uma confirmação por e-mail.
        Isso é independente do cancelamento da renovação da assinatura. Os prazos e as condições aplicáveis,
        incluindo qualquer perda válida do direito em caso de entrega digital imediata, são explicados nos{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/de/terms.html" target="_blank" rel="noreferrer">termos da Alemanha</a>{' '}
        e nos{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/at/terms.html" target="_blank" rel="noreferrer">termos da Áustria</a> da Apple.
        Entre em contato conosco para obter suporte para o App ou tirar dúvidas sobre seus direitos obrigatórios.
      </p>

      <h2>5. Direitos obrigatórios e alterações</h2>
      {/* 审校：§5 强制权利句点名 EU/UK 与澳新消费者法，照译；巴西 CDC（Lei 8.078/1990，含 art. 51 不公平条款无效、art. 101 消费者住所地管辖）仅被「其他地方不能合法排除的权利」概括涵盖，未点名。是否需要点名，请法务决定。 */}
      <p>
        As proteções, garantias e meios de reparação obrigatórios do consumidor se aplicam. Isso inclui os direitos previstos na
        legislação aplicável da UE/do Reino Unido e nas leis de defesa do consumidor da Austrália e da Nova Zelândia, quando pertinentes, e
        os direitos em outros lugares que não possam ser excluídos legalmente. Nada aqui impõe um foro exclusivo na
        Califórnia, implica renúncia a esses direitos nem elimina o direito de recorrer aos tribunais locais competentes
        ou a um procedimento legal de resolução de disputas.
      </p>
      <p>
        Procuramos manter o App, mas não podemos prometer que o texto gerado, os dados de mapas de terceiros
        ou todos os recursos estarão sempre disponíveis ou livres de erros. As garantias e os deveres aplicáveis
        continuam valendo. As disposições de licença de software do Standard EULA continuam sujeitas aos seus termos
        e à legislação local obrigatória; este aviso complementar não cria nenhuma exclusão geral adicional de garantia
        nem limite de responsabilidade.
      </p>
      <p>
        Se os termos ou os recursos pagos mudarem de forma relevante, daremos o aviso adequado e obteremos sua
        concordância quando exigido. Uma data publicada, por si só, não altera as condições de compras existentes
        nem constitui consentimento para tratamento adicional de dados pessoais.
      </p>
      <p>
        Para as assinaturas Pro mensais e anuais às quais se aplique a legislação francesa de defesa do consumidor, consulte o
        aviso sobre a garantia legal na seção 5.1 das{' '}
        <NavLink to={productPath('/terms/fr')} navigate={navigate} hrefLang="fr" lang="fr">conditions en français</NavLink>.
        O aviso não reduz o acesso concedido por um código de presente. Você pode entrar em contato com a Vertex Horizon Inc.
        pelos dados abaixo para solicitações de garantia relacionadas ao app; os procedimentos de compra e de reembolso
        cobrados pela Apple continuam disponíveis conforme descrito na seção 4.
      </p>

      <h2>6. Contato e avisos de terceiros</h2>
      <p><strong>Vertex Horizon Inc.</strong></p>
      <p>
        <strong>E-mail:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Endereço postal:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Telefone comercial:</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        Constituída em Delaware, Estados Unidos, em 17 de fevereiro de 2026. Órgão de registro:
        Delaware Secretary of State, Division of Corporations. Número de registro em Delaware (file number): 10514361.
        Representada por Guikai Huang, presidente e diretor-executivo (President and Chief Executive Officer).
      </p>
      <p>
        Consulte Ajustes → Sobre → Avisos de terceiros no App para ver as licenças e as atribuições dos componentes e recursos
        incluídos. O uso desses recursos não implica endosso por parte de seus
        criadores.
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/privacy/pt-br')} navigate={navigate}>Política de Privacidade</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Suporte</NavLink>
        </span>
      </div>
    </article>
  )
}
