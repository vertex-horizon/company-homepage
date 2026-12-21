/**
 * 待法务审校，未生效：巴西葡萄牙语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）；2026-12-20 按英文源修订同步：§4.2 EU/EEA、英国传输依据，条款版本号与菜单路径，Apple Account。
 *
 * 发布条件：巴西法律（LGPD / CDC / ECA Digital）审校通过、删除页面顶部的 LegalDraftNotice、
 * routeMetadata 里本页 draft 改为 false 之后才算发布；在此之前本页不生效。
 * 英文 Privacy.jsx 是事实与义务的权威来源；本页逐句翻译，不增删、不按巴西法「本地化」法律实质。
 * 术语：个人数据处理相关用 LGPD 用语（controlador、operador、titular、tratamento、base legal、
 * legítimo interesse、consentimento、revogação）；GDPR / 加拿大 / 新西兰等段落照译。
 * 界面名称取 App 的 pt（巴西葡语）文案；iOS 系统路径取 Apple 巴西葡语 iOS 的官方叫法。
 * `{/* 审校：… *\/}` 注释是交给法务的审校项。
 */
import OptionalTransferDetails from './OptionalTransferDetails.jsx'
import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

export default function PrivacyPtBr({ navigate }) {
  return (
    <article className="c-doc" lang="pt-BR">
      <header>
        <h1>Política de Privacidade</h1>
        <div className="c-doc-meta">
          <span><strong>Última atualização:</strong> 20 de dezembro de 2026</span>
          <span><strong>Data de vigência:</strong> 1º de outubro de 2026</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/privacy">Rascunho de tradução automática, pendente de revisão jurídica e ainda não vigente; atualmente se aplica a versão em inglês.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>Nome do app:</strong> Mapvoy. O fornecedor é a Vertex Horizon Inc.</p>

      <LegalLanguageLinks group="privacy" current="privacyPtBr" navigate={navigate} />

      <p>
        O Mapvoy é desenvolvido pela <strong>Vertex Horizon Inc.</strong> (“nós”, “nosso”, “nossa”).
        Esta Política de Privacidade explica quais dados o Mapvoy coleta, como eles são usados
        e quais escolhas você tem.
      </p>
      {/* 审校：版本说明 — 巴西葡语界面自 App 1.3.1 才提供；文中针对旧版 1.1 的菜单路径，用户在旧版里实际看到的是英文界面。本稿按要求统一使用现行巴西葡语界面名，是否需要对旧版路径另注英文原名，请法务/产品确认。 */}
      <p>
        <strong>Nota sobre versões:</strong> Diferentes versões instaladas podem ter controles de privacidade e padrões de compartilhamento diferentes.
        As descrições de funcionamento abaixo distinguem a versão legada 1.1 das versões que contêm a atualização de privacidade.
        Verifique a versão do app instalada e seus ajustes de compartilhamento. A atualização deste aviso não altera o
        funcionamento de um app mais antigo já instalado.
      </p>

      <div className="c-doc-summary">
        <strong>Em resumo:</strong> O Mapvoy é um app que prioriza a privacidade.
        Não operamos um servidor (backend) que armazene sua Fototeca ou seu banco de dados local de viagens, e não
        mantemos cópias remotas deles. Os serviços da Apple
        processam solicitações de mapas e endereços. Usamos a Apple e a RevenueCat para compras, o Firebase e
        o Sentry para diagnósticos e para a análise de uso opcional. Esses serviços recebem identificadores
        técnicos e as informações descritas abaixo. Não recebemos sua Conta Apple nem seus dados de pagamento.
      </div>

      <h2>1. Informações que tratamos no dispositivo</h2>
      <p>
        Quando você usa o Mapvoy, o app lê os seguintes dados do seu dispositivo.{' '}
        <strong>Sua Fototeca e seu banco de dados de viagens são armazenados localmente</strong>:
      </p>

      <h3>1.1 Metadados da Fototeca</h3>
      {/* 审校：§1.1 “Offloading the App” 译为 Apple 巴西葡语 iOS 的功能名「Desinstalar App」（保留文稿与数据），与「Apagar App」（remove）区分；为避免普通读者把 desinstalar 理解为删除，加了括注说明是 iOS 功能名。§7「Exclusão」与条款 §4 同此处理。 */}
      <ul>
        <li><strong>O quê:</strong> Coordenadas GPS (latitude/longitude), data e hora e informações da câmera incorporadas às suas fotos (metadados EXIF).</li>
        <li><strong>Por quê:</strong> Para posicionar suas fotos no globo e detectar suas viagens automaticamente.</li>
        <li><strong>Armazenamento e solicitações:</strong> Os metadados das fotos são armazenados no banco de dados local do Mapvoy. Quando você solicita detalhes de lugares ou mapas, os serviços de geocodificação e de mapas da Apple podem receber as coordenadas ou a região do mapa necessárias para responder à solicitação.</li>
        <li><strong>Por quanto tempo:</strong> Até você apagar os registros locais ou remover o App. Desinstalar o App (recurso “Desinstalar App” do iOS) preserva seus documentos e dados. Removê-lo não apaga os originais do app Fotos da Apple, as exportações que você salvou em outro lugar nem as cópias em backups do dispositivo ou do sistema; gerencie-os separadamente pela Apple ou pelo provedor de armazenamento escolhido por você.</li>
        <li><strong>Dados de imagem:</strong> O Mapvoy acessa as fotos pelo PhotoKit da Apple para navegação, análise local de cenas e de qualidade e destaques. O app Fotos da Apple pode baixar fotos do iCloud quando necessário. O Acesso Limitado restringe as fotos disponíveis para o App. Não enviamos sua Fototeca para nossos servidores. Você controla qualquer exportação ou compartilhamento que iniciar.</li>
      </ul>

      <h3>1.2 Localização do dispositivo</h3>
      <ul>
        <li><strong>O quê:</strong> Sua localização atual quando você usa recursos de localização, como mostrar sua posição no mapa. Ela pode ser exata se você ativar a Localização Exata no iOS; caso contrário, o iOS fornece uma localização aproximada.</li>
        <li><strong>Por quê:</strong> Para exibir sua posição atual no globo.</li>
        <li><strong>Tratamento:</strong> O app usa a localização localmente; os serviços de mapas e de geocodificação da Apple podem processar uma solicitação de localização ou de região do mapa quando você usa esses recursos.</li>
        <li><strong>Permissão:</strong> O Mapvoy solicita apenas a permissão “Durante o Uso do App”. Não solicitamos a permissão “Sempre” nem localização em segundo plano. Você pode alterar a permissão e a precisão da localização nos Ajustes do iOS.</li>
      </ul>

      <h3>1.3 Microfone e reconhecimento de fala (opcional)</h3>
      <ul>
        <li><strong>O quê:</strong> Entrada de voz para a busca de viagens.</li>
        <li><strong>Por quê:</strong> Para converter suas consultas faladas em busca.</li>
        <li><strong>Tratamento e limite entre versões:</strong> A versão legada 1.1 usa o reconhecimento de fala da Apple sem exigir reconhecimento no dispositivo; a Apple pode processar seu áudio em seus servidores. Nas versões que contêm a atualização de privacidade, a busca por voz exige suporte da Apple ao reconhecimento no dispositivo para o idioma atual e processa o áudio localmente. Se não estiver disponível, use a busca pelo teclado; o App não recorre ao reconhecimento em servidor. Os termos de privacidade da Apple se aplicam ao serviço de fala dela.</li>
        <li><strong>Permissão:</strong> Solicitada somente se você tocar no botão do microfone.</li>
      </ul>

      <h3>1.4 Conteúdo gerado por IA (Apple Foundation Models)</h3>
      <ul>
        <li><strong>O quê:</strong> Onde disponível, o Mapvoy usa os Foundation Models da Apple no dispositivo para gerar narrativas de viagem a partir de informações locais das viagens.</li>
        <li><strong>Por quê:</strong> Para escrever um resumo poético de cada viagem.</li>
        <li><strong>Onde ficam os dados:</strong> Essa geração é executada no seu dispositivo. O Mapvoy não envia seus prompts, fotos nem banco de dados de viagens a um serviço de IA na nuvem. Você pode optar por compartilhar o texto gerado ou o conteúdo exportado com outros apps.</li>
        <li><strong>Disponibilidade:</strong> O texto generativo exige iOS 26 ou posterior, um dispositivo compatível e o Apple Intelligence disponível para seu idioma e região, com os modelos prontos. Caso contrário, o Mapvoy usa resumos locais baseados em templates. O Pro não ativa o Apple Intelligence.</li>
      </ul>

      <h2>2. Informações enviadas para fora do dispositivo (limitadas)</h2>

      <h3>2.1 Diagnósticos de falhas e erros (Firebase Crashlytics e Sentry)</h3>
      <ul>
        <li><strong>O quê:</strong> Rastros de falhas, erros não fatais, travamentos do app, versões do app e do sistema operacional, informações do dispositivo, identificadores de instalação e contexto técnico, como a tela atual e diagnósticos de solicitações de rede.</li>
        <li><strong>Por quê:</strong> Para diagnosticar falhas e melhorar a confiabilidade. Os relatórios podem ser associados a uma instalação ou a um dispositivo.</li>
        <li><strong>Controle:</strong> Na versão legada 1.1, o relatório de falhas fica ativado por padrão, sujeito à sua preferência salva. Nas versões que contêm a atualização de privacidade, o relatório de falhas da versão da App Store fica desativado por padrão e o compartilhamento exige sua ativação explícita (opt-in). Você pode alterar “Compartilhar relatórios de falhas” em Ajustes → Privacidade e Segurança. Desativá-lo interrompe o compartilhamento correspondente futuro; não apaga os relatórios já recebidos.</li>
        <li><strong>Funcionamento após a atualização de privacidade:</strong> Um ajuste antigo ativado por padrão não é tratado como consentimento. O Firebase é inicializado com a coleta de análise e de falhas desativada; a respectiva escolha explícita de compartilhamento e a limpeza de dados pendentes controlam a coleta. A inicialização do SDK não é uma promessa de tráfego zero para o serviço. Registros de diagnóstico locais não são enviados automaticamente apenas por existirem no seu dispositivo.</li>
        <li><strong>Imagens:</strong> O Session Replay está desativado na versão da App Store. O Mapvoy não anexa imagens da Fototeca a esses relatórios.</li>
        <li><strong>Provedores:</strong> <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase</a> e <a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Sentry</a>.</li>
      </ul>

      <h3>2.2 Diagnósticos de desempenho</h3>
      <ul>
        <li><strong>O quê:</strong> Tempos de inicialização e de operações, latência de rede, uso de recursos e informações do dispositivo e do app. A versão 1.1 pode usar o Firebase Performance, incluindo segmentação geográfica aproximada com base no IP da conexão. Nas versões que contêm a atualização de privacidade, a coleta automática e a instrumentação do Firebase Performance estão permanentemente desativadas.</li>
        <li><strong>Provedores:</strong> A versão 1.1 pode usar o Firebase Performance e rastros de desempenho amostrados do Sentry. Nas versões que contêm a atualização de privacidade, o rastreamento de desempenho do Sentry, tanto o automático quanto o criado pelo app, e o Session Replay estão desativados. Os diagnósticos do Apple MetricKit e os registros de desempenho locais são processados no dispositivo; resumos técnicos de desempenho selecionados usam o canal opcional de análise.</li>
        <li><strong>Controle:</strong> A análise de uso e o compartilhamento de desempenho ficam desativados por padrão na versão legada 1.1 da App Store e nas versões que contêm a atualização de privacidade, sujeitos às preferências explícitas salvas. Você pode alterar “Compartilhar análise de uso” em Ajustes → Privacidade e Segurança. Desativá-lo interrompe o compartilhamento correspondente futuro e descarta eventos pendentes do app; não apaga dados já recebidos por um provedor nem cancela solicitações já entregues.</li>
      </ul>

      <h3>2.3 Análise de uso (Firebase Analytics)</h3>
      <ul>
        <li><strong>O quê:</strong> Interações com recursos, eventos de introdução (onboarding) e de assinatura, eventos de compra, preferências do app, identificadores da instância do app e do dispositivo e localização aproximada derivada da conexão de rede. Esses eventos não incluem imagens da Fototeca nem os campos de GPS precisos usados para montar seu banco de dados de viagens.</li>
        <li><strong>Por quê:</strong> Para entender o uso dos recursos e melhorar o app. Os eventos podem ser associados à mesma instalação do app ou ao mesmo dispositivo.</li>
        <li><strong>Controle:</strong> Desativada por padrão na versão da App Store; altere “Compartilhar análise de uso” em Ajustes → Privacidade e Segurança.</li>
      </ul>

      <h3>2.4 Compras (Apple e RevenueCat)</h3>
      <ul>
        <li><strong>O quê:</strong> A Apple processa os pagamentos. A RevenueCat recebe o histórico de compras/transações e o status da assinatura, além de um ID de usuário do app persistente e gerado aleatoriamente, também usado como token de conta do app no StoreKit (app account token). A versão 1.1 também envia atributos de assinante de variante de build, região ampla e coorte de diagnóstico; as versões que contêm a atualização de privacidade removem esses atributos de assinante definidos pelo Mapvoy. Os SDKs da RevenueCat e da Apple ainda podem receber informações comuns do app, do dispositivo, da loja/país e da conexão necessárias para operar seus serviços.</li>
        <li><strong>Por quê:</strong> Validação de compras, restauração de compras, gerenciamento de assinaturas e análise de assinaturas.</li>
        <li><strong>Controle:</strong> Os serviços de compra funcionam separadamente da opção de análise de uso opcional. Não recebemos sua Conta Apple, os dados do seu cartão de pagamento nem seu endereço de cobrança.</li>
      </ul>

      <p>
        Nas versões anteriores à atualização de sincronização de compras sob demanda, os serviços de compra
        são inicializados quando o Mapvoy é aberto. A RevenueCat pode então receber o ID de usuário do app
        persistente e informações técnicas sobre o app, o dispositivo e a conexão, mesmo que você não
        tenha comprado o Mapvoy Pro. Nas versões que contêm essa atualização, o StoreKit verifica os direitos
        de acesso locais e a RevenueCat é inicializada quando uma transação verificada é registrada ou quando
        você restaura as compras explicitamente. Isso também pode acontecer na abertura do app, quando uma
        transação verificada não concluída é entregue. Esses serviços funcionam separadamente da análise de
        uso opcional e não enviam sua Fototeca nem seu banco de dados local de viagens à RevenueCat.
      </p>

      <h3>2.5 Configuração do app (Firebase Remote Config)</h3>
      <p>
        O Firebase Remote Config recebe informações do app, do sistema operacional, de idioma, de país/região e da
        instalação para fornecer ajustes de recursos e experimentos. Na versão legada 1.1,
        solicitações de configuração podem ocorrer mesmo quando a análise opcional está desativada. Nas versões que contêm a atualização de privacidade, a busca
        remota e as atualizações de configuração em tempo real exigem o consentimento para a análise de uso. A limpeza de dados pendentes e o consentimento atual controlam a coleta;
        a inicialização em si não é uma promessa de tráfego zero do SDK para o serviço. Com a análise de uso desativada ou o consentimento revogado, o App usa ajustes de recursos
        locais/padrão e interrompe novas buscas e atualizações em tempo real. Solicitações já em andamento ainda podem chegar ao provedor; resultados recebidos após a revogação são ignorados. Nenhuma Fototeca ou banco de dados de viagens é incluído.
      </p>

      <h3>2.6 Recursos públicos de mapas e suporte</h3>
      <p>
        O Mapvoy baixa arquivos públicos de terreno e de imagens do armazenamento Backblaze B2 nos
        Estados Unidos (US East). Essas solicitações expõem
        seu endereço IP, o recurso solicitado e informações comuns de conexão ao provedor de
        hospedagem. Baixar um arquivo de mapa não envia sua Fototeca nem seu banco de dados local de viagens.
        Se você nos enviar um e-mail, recebemos seu endereço de e-mail, sua mensagem e os anexos que você escolher enviar;
        envie apenas o necessário para resolver sua solicitação.
      </p>
      <p>
        Os sites da nossa empresa e do produto são hospedados no GitHub Pages, que registra os endereços
        IP dos visitantes por motivos de segurança. As mensagens enviadas ao nosso e-mail de suporte são entregues por meio dos
        serviços de e-mail do Google. Esses provedores podem tratar informações do serviço nos Estados Unidos e
        em outros países onde operam; a localização da nossa pessoa de contato não determina
        todos os locais de tratamento.
      </p>

      <h2>3. Informações que não coletamos</h2>
      <p>Não coletamos:</p>
      <ul>
        <li>Seu nome, endereço de e-mail ou número de telefone para usar o app; se você entrar em contato com o suporte por e-mail, recebemos o endereço e as informações que você escolher enviar</li>
        <li>Uma conta de usuário (o Mapvoy não exige login)</li>
        <li>Seus contatos ou dados de redes sociais</li>
        <li>Seu histórico de navegação ou outros apps que você usa</li>
        <li>Sua Fototeca em nossos servidores (as fotos são acessadas e processadas localmente)</li>
        <li>Identificadores de rastreamento entre apps ou sites (IDFA)</li>
        <li>Sua localização precisa de forma contínua em segundo plano</li>
      </ul>

      <h2>4. Serviços de terceiros</h2>
      {/* 审校：§4 “processors acting for us” 译为 LGPD 用语「operadores que atuam em nosso nome」（LGPD art. 5º VII），而非葡语版 GDPR 的 subcontratante；“determine purposes” 对应 controlador 概念（art. 5º VI）。请确认在面向 EU/UK 读者的同一段里用 LGPD 用语是否可接受。 */}
      <p>
        O Mapvoy usa os serviços abaixo. Continuamos responsáveis pelas finalidades e pelo tratamento dos dados
        pessoais que determinamos, inclusive por solicitações relativas a operadores que atuam em nosso nome. Alguns provedores,
        como a Apple para pagamentos e seus serviços de conta, também determinam suas próprias finalidades de tratamento;
        as políticas deles explicam esse tratamento. Listar um provedor não transfere nossas responsabilidades
        nem limita seus direitos.
      </p>

      <table>
        <thead>
          <tr>
            <th>Serviço</th>
            <th>Finalidade</th>
            <th>Política de privacidade</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Apple App Store</strong></td>
            <td>Distribuição, compras no app</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Privacidade da Apple</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Crashlytics</strong></td>
            <td>Relatórios de falhas (ver §2.1)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Privacidade do Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Analytics</strong></td>
            <td>Análise de uso e de compras (ver §2.3)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Privacidade do Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Performance e Remote Config</strong></td>
            <td>Diagnósticos de desempenho e configuração do app (ver §2.2 e §2.5)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Privacidade do Firebase</a></td>
          </tr>
          <tr>
            <td><strong>Sentry</strong></td>
            <td>Diagnósticos de falhas, erros e desempenho</td>
            <td><a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Privacidade do Sentry</a></td>
          </tr>
          <tr>
            <td><strong>RevenueCat</strong></td>
            <td>Gerenciamento e análise de compras e assinaturas</td>
            <td><a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noreferrer">Privacidade da RevenueCat</a></td>
          </tr>
          <tr>
            <td><strong>Mapas e geocodificação da Apple</strong></td>
            <td>Solicitações de mapas e endereços</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Privacidade da Apple</a></td>
          </tr>
          <tr>
            <td><strong>Backblaze B2</strong></td>
            <td>Downloads públicos de terreno e de imagens (ver §2.6)</td>
            <td><a href="https://www.backblaze.com/company/policy/privacy" target="_blank" rel="noreferrer">Privacidade da Backblaze</a></td>
          </tr>
          <tr>
            <td><strong>GitHub Pages</strong></td>
            <td>Hospedagem de sites e registros de segurança (ver §2.6)</td>
            <td><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noreferrer">Privacidade do GitHub</a></td>
          </tr>
          <tr>
            <td><strong>Serviços de e-mail do Google</strong></td>
            <td>Entrega da correspondência de suporte (ver §2.6)</td>
            <td><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Privacidade do Google</a></td>
          </tr>
          <tr>
            <td><strong>Apple MetricKit</strong></td>
            <td>Métricas de desempenho (ver §2.2)</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Privacidade da Apple</a></td>
          </tr>
        </tbody>
      </table>

      <h3>4.1 Finalidades e bases legais</h3>
      {/* 审校：§4.1 原文只列 EU/UK 法下的处理依据，照译。LGPD art. 7º 有自己的 bases legais（执行合同、履行法定义务、legítimo interesse、consentimento 等），对巴西用户本稿未列明适用依据；是否需要在英文源补写巴西段落，属法务决定，本稿不新增。“legitimate interest” 译为 LGPD 用语「legítimo interesse」（葡语版 GDPR 作 interesses legítimos），“withdraw consent” 译为「revogar」（LGPD art. 8º §5º）。 */}
      <p>
        Quando a legislação de proteção de dados da UE ou do Reino Unido se aplicar, as seguintes bases legais se aplicam às finalidades que
        determinamos. Uma permissão do iOS controla o acesso ao dispositivo; ela, por si só, não substitui a base
        legal nem as escolhas de compartilhamento separadas descritas acima.
      </p>
      <ul>
        <li><strong>Recursos do app solicitados:</strong> O tratamento de dados locais de fotos/viagens, dos mapas solicitados e das exportações selecionadas é necessário para fornecer os recursos que você pede, para a execução do nosso contrato com você.</li>
        <li><strong>Compras e restauração:</strong> Identificadores de transação e informações de direitos de acesso são tratados para executar nosso contrato e fornecer ou restaurar o Pro. Registros exigidos pela legislação contábil ou por outra legislação aplicável são tratados para cumprir essas obrigações legais. A Apple determina suas próprias bases legais para o tratamento de pagamentos e de contas.</li>
        <li><strong>Análise opcional, compartilhamento de desempenho e experimentos de configuração nas versões que contêm a atualização de privacidade:</strong> Seu consentimento. Você pode revogá-lo nos Ajustes sem perder os recursos principais locais; a revogação não afeta o tratamento realizado de forma lícita antes dela.</li>
        <li><strong>Compartilhamento de falhas/erros:</strong> As versões que contêm a atualização de privacidade usam seu consentimento explícito. A versão 1.1 usa um ajuste ativado por padrão, com possibilidade de desativação (opt-out), com base no nosso legítimo interesse em diagnosticar falhas e manter a confiabilidade do app; você pode se opor e desativá-lo. Esse padrão antigo não é descrito como consentimento.</li>
        <li><strong>Configuração antiga e segurança:</strong> A configuração da versão 1.1 se baseia no nosso legítimo interesse em fornecer ajustes de recursos. A proteção do App e o combate a abusos se baseiam em nossos legítimos interesses, ponderados com os seus direitos. Nas versões que contêm a atualização de privacidade, a configuração remota e os experimentos são opcionais e usam o consentimento, conforme indicado acima; não os classificamos como necessários para usar o App.</li>
        <li><strong>Suporte:</strong> Responder à sua solicitação sobre o app ou a assinatura é necessário para atender você nos termos do nosso contrato; outras correspondências se baseiam no nosso legítimo interesse em responder a perguntas. Mantemos registros quando necessário para cumprir obrigações legais ou tratar de reivindicações legais.</li>
      </ul>

      <h3>4.2 Locais de tratamento e salvaguardas para transferências</h3>
      <p>
        A Vertex Horizon Inc. está sediada nos Estados Unidos. Nosso contato de privacidade e suporte fica
        nos Estados Unidos; provedores de e-mail podem tratar mensagens em outros países.
        A RevenueCat, Inc. presta nossos serviços de compras e de direitos de acesso
        nos Estados Unidos. Sua Fototeca e seu banco de dados local de viagens não são enviados a nós nem à
        RevenueCat como parte desses serviços.
      </p>
      <p>
        Quando os diagnósticos do Sentry estão ativados, os relatórios são armazenados nos Estados Unidos. As afiliadas do Sentry
        responsáveis pelo serviço e pelo suporte técnico também podem tratar informações relevantes na Áustria,
        no Canadá e nos Países Baixos. A Functional Software, Inc., que opera sob o nome Sentry, participa
        atualmente do <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Swiss–U.S. Data Privacy Framework</a> (Estrutura de Privacidade de Dados Suíça–EUA) para o tratamento abrangido nos EUA.
        Nosso contrato de tratamento de dados com o Sentry inclui cláusulas contratuais-padrão adaptadas à legislação
        suíça como alternativa quando essa estrutura não abrange uma transferência.
      </p>
      {/* 审校：§4.2 原文的跨境传输保障只覆盖瑞士（Swiss–U.S. DPF、瑞士化 SCC）与 EU/EEA、英国（2026-12-20 新增段）。LGPD art. 33 及 ANPD Resolução CD/ANPD nº 19/2024（标准合同条款）对从巴西向境外传输另有机制要求，本稿未提及巴西的传输依据；是否需要补写属法务决定，本稿不新增。§4.4（单独的 JSON 段落）同样涉及巴西用户的境外传输告知，请一并审阅。 */}
      <p>
        As transferências abrangidas da Suíça para a{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> nos Estados Unidos se baseiam no Swiss–U.S. Data Privacy Framework.
        As transferências restritas da Suíça para a Backblaze, Inc. e para a RevenueCat, Inc. estão sujeitas às cláusulas
        contratuais-padrão da Comissão Europeia, com adaptações suíças, incorporadas, respectivamente, ao{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">aditivo de tratamento de dados da Backblaze</a> e ao{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">aditivo de tratamento de dados da RevenueCat</a>.
        Esses mecanismos não significam que todos os locais de tratamento estejam abrangidos pela estrutura dos EUA
        nem que a própria Vertex Horizon Inc. seja certificada.
      </p>
      {/* 审校：§4.2 EU/EEA、英国到美国传输段为 2026-12-20 英文源新增，机翻待审。 */}
      <p>
        Quando se aplicar a legislação de proteção de dados da UE/do EEE ou do Reino Unido, as transferências para
        destinatários nos Estados Unidos adotam as salvaguardas a seguir. As transferências abrangidas para a{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a> (para o Firebase, o Google Analytics e o serviço de e-mail do Google Workspace que entrega nossa correspondência de suporte) e para a{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Functional Software, Inc. (Sentry)</a> se baseiam no
        EU–U.S. Data Privacy Framework (Estrutura de Privacidade de Dados UE–EUA) e, para dados do Reino Unido, na sua
        UK Extension (extensão para o Reino Unido). Os termos de tratamento de dados firmados por esses fornecedores
        conosco incluem as cláusulas contratuais-padrão da Comissão Europeia, complementadas, para dados do Reino Unido,
        pelo UK International Data Transfer Addendum (aditivo do Reino Unido para transferências internacionais de dados),
        como alternativa quando essa estrutura não se aplicar a uma transferência. As transferências para a Backblaze, Inc.
        para o download de arquivos de mapas públicos estão sujeitas às cláusulas contratuais-padrão da Comissão Europeia,
        modificadas, para dados do Reino Unido, pelo UK Addendum (aditivo do Reino Unido), nos termos do{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">aditivo de tratamento de dados da Backblaze</a>. A RevenueCat, Inc. não participa dessa estrutura; as transferências da UE/do EEE
        para a RevenueCat estão sujeitas às cláusulas contratuais-padrão da Comissão Europeia, e as transferências do
        Reino Unido, ao UK Addendum a essas cláusulas, incorporados ao{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">aditivo de tratamento de dados da RevenueCat</a>.
        De acordo com a{' '}
        <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Política de Privacidade da Apple</a>, os dados pessoais de pessoas no EEE, no Reino Unido e
        na Suíça são controlados pela Apple Distribution International Limited, na Irlanda, e as transferências
        internacionais da Apple são regidas por cláusulas contratuais-padrão. Esses mecanismos não significam que a
        própria Vertex Horizon Inc. seja certificada no âmbito do Data Privacy Framework. Sua fototeca, seu banco de
        dados local de viagens e o tratamento no dispositivo pelos Foundation Models não fazem parte dessas
        transferências.
      </p>
      <p>
        Os serviços do Google envolvem a Google LLC nos Estados Unidos e podem envolver tratamento em outros
        países ou territórios. O Google publica informações específicas de cada serviço sobre os{' '}
        <a href="https://business.safety.google/adssubprocessors/" target="_blank" rel="noreferrer">locais dos provedores do Analytics</a>, os{' '}
        <a href="https://firebase.google.com/support/privacy#data_storage_and_processing_locations" target="_blank" rel="noreferrer">locais globais de tratamento do Firebase</a> e os{' '}
        <a href="https://firebase.google.com/terms/subprocessors" target="_blank" rel="noreferrer">provedores de suporte</a>, além dos{' '}
        <a href="https://workspace.google.com/terms/subprocessors/" target="_blank" rel="noreferrer">países de tratamento e suporte do Workspace</a>.
        Essas informações descrevem possíveis locais de serviço; seus dados não são necessariamente tratados em todos os
        locais listados. Os locais corporativos dos provedores do Analytics não são locais fixos de armazenamento de dados.
        Os demais provedores de recursos e de sites descritos nesta política também podem tratar informações de conexão
        fora do seu país.
        Você pode entrar em contato conosco para saber os locais de tratamento e as salvaguardas específicos de cada serviço relevantes para
        suas informações e solicitar uma cópia das salvaguardas aplicáveis, quando disponível, sujeita às
        supressões necessárias para proteger informações de outras pessoas e termos confidenciais.
      </p>

      <h3>4.3 Retenção</h3>
      <ul>
        <li><strong>Conteúdo local:</strong> Armazenado até você apagar os dados locais correspondentes ou remover o App, ressalvadas as exportações separadas, os backups do dispositivo e a desinstalação que mantém os dados, conforme descrito em §1.1. Imagens em cache podem ser descartadas antes.</li>
        <li><strong>Diagnósticos e análises:</strong> A retenção depende dos ajustes implantados nos provedores e do tempo necessário para investigar falhas ou avaliar o uso dos recursos em questão. Apagamos ou anonimizamos os registros quando não forem mais necessários para essas finalidades, a menos que uma obrigação legal ou uma reivindicação em curso exija a retenção. Desativar o compartilhamento interrompe o compartilhamento correspondente futuro; não é uma solicitação de exclusão de registros anteriores.</li>
        <li><strong>Ajustes do Google Analytics:</strong> Conforme verificado em 1º de outubro de 2026, a retenção de dados de usuários e de eventos está definida em 14 meses. O prazo dos dados de usuários é reiniciado a cada nova atividade, portanto os dados associados a um identificador de usuário ativo podem permanecer por mais tempo. Esse ajuste não limita a maioria dos relatórios agregados padrão nem cópias independentes em outros serviços. <a href="https://support.google.com/analytics/answer/7667196?hl=en" target="_blank" rel="noreferrer">O Google explica esses limites</a>. Alterar uma preferência de compartilhamento não apaga, por si só, esses registros anteriores.</li>
        <li><strong>Registros de compras:</strong> Mantidos pelo tempo necessário para fornecer e restaurar direitos de acesso e tratar reembolsos ou disputas, e por qualquer prazo legal de guarda de registros aplicável. A retenção dos registros de pagamento da própria Apple é determinada pela Apple.</li>
        <li><strong>Suporte:</strong> Mantidos enquanto sua solicitação e qualquer acompanhamento necessário estiverem sendo resolvidos e, depois, apagados quando não forem mais necessários, exceto os registros exigidos para obrigações legais ou reivindicações.</li>
      </ul>
      <p>
        Não prometemos um prazo de retenção único para todos os sistemas dos provedores. Entre em contato conosco para saber os
        ajustes atuais ou solicitar a exclusão de registros relacionados a você. Cópias nos sistemas de backup dos provedores
        podem permanecer até que os ciclos normais de exclusão desses sistemas sejam concluídos; exceções legais de retenção
        serão explicadas quando se aplicarem à sua solicitação.
      </p>

      <OptionalTransferDetails language="pt" />

      <h2>5. Compras no app (Mapvoy Pro)</h2>
      <p>
        O Mapvoy oferece produtos de assinatura (“Mapvoy Pro”). As transações de assinatura são processadas pela Apple.
        A RevenueCat trata o histórico de transações, o status da assinatura e os identificadores do app descritos em §2.4.
        Não vemos sua Conta Apple, sua forma de pagamento nem seu endereço de cobrança.
      </p>
      <p>Para gerenciar ou cancelar sua assinatura:</p>
      <ol>
        <li>Abra o app Ajustes no seu iPhone</li>
        <li>Toque no seu nome, na parte superior</li>
        <li>Toque em <strong>Assinaturas</strong></li>
        <li>Selecione o Mapvoy</li>
      </ol>
      <p>
        O processo de reembolso da Apple se aplica sem limitar os direitos obrigatórios do consumidor.
        Consulte <a href="https://support.apple.com/pt-br/HT202039" target="_blank" rel="noreferrer">Assinaturas da Apple</a>.
      </p>

      <h2>6. Privacidade de crianças</h2>
      {/* 审校：§6 原文以 13 岁为界，照译。巴西法下：ECA（Lei 8.069/1990）以未满 12 岁为 criança、12–18 岁为 adolescente；LGPD art. 14 要求处理儿童数据须由至少一名父母或法定监护人给予具体且显著的同意，并以「melhor interesse」为原则；ECA Digital（Lei 15.211/2025）对数字产品有默认高保护等要求。这些与「13 岁以下」口径不一致，本稿不新增，请法务判断英文源是否需要补写巴西段落。“parental permission” 译为「autorização dos pais」。 */}
      <p>
        O Mapvoy não é direcionado a crianças menores de 13 anos. Se você acredita que uma criança nos forneceu informações
        pessoais, entre em contato conosco para que possamos investigar e atender à solicitação.
      </p>
      <p>
        As regras locais podem estabelecer uma idade maior para consentir de forma independente com o compartilhamento opcional de dados.
        Nas versões que contêm a confirmação de compartilhamento regional, ativar a análise de uso ou os
        relatórios de falhas pede que você confirme que pode consentir por si mesmo de acordo com as regras do lugar onde
        você mora. Se não puder confirmar, mantenha esse compartilhamento desativado; os recursos principais locais continuam disponíveis.
        A declaração registra apenas a versão do aviso e o horário no seu dispositivo. Ela não coleta
        sua data de nascimento nem seu país, não é enviada a um serviço de análise e não é uma prova verificada de idade
        ou de autorização dos pais. Uma preferência de compartilhamento salva anteriormente não é tratada como uma nova declaração.
      </p>
      {/* 审校：§6 各国自主同意年龄清单不含巴西，照译未增补。LGPD 对 12–18 岁 adolescente 的同意能力没有设定单一数字门槛（民法上 16 岁以下为 absolutamente incapaz、16–18 岁为 relativamente incapaz），巴西用户依「当地规则」自行确认是否可独立同意，这一机制在巴西法下是否充分，请法务确认。 */}
      <p>
        Para esse compartilhamento opcional, a idade para consentir por conta própria é de 13 anos na Suécia, na Finlândia e em Portugal,
        14 anos na Áustria e na Itália, 15 anos na Dinamarca e na Tchéquia e 16 anos na Alemanha e nos Países Baixos. Abaixo dessa idade, mantenha o compartilhamento opcional desativado.
        Esses limites não aumentam a idade para usar os recursos locais do Mapvoy. Você sempre pode
        desativar o compartilhamento; os limites não impedem que você entre em contato conosco para revogar o consentimento
        ou perguntar sobre seus direitos de privacidade.
      </p>

      <h2>7. Seus direitos</h2>
      {/* 审校：§7 权利清单照译 GDPR 口径（acesso、correção、exclusão、restrição、portabilidade、oposição、revogação do consentimento）。LGPD art. 18 另有确认处理存在、匿名化/封锁/删除不必要数据、获知共享对象、获知不同意的后果等权利，art. 20 规定可请求复核仅基于自动化处理的决定；art. 19 规定完整答复期限 15 日。本稿未新增，请法务判断。“titular” 未出现在原文，未硬加。 */}
      <p>
        Você pode gerenciar os dados locais do app e as preferências de compartilhamento no seu dispositivo. Para dúvidas ou solicitações
        sobre informações que tratamos ou que provedores tratam em nosso nome, entre em contato conosco no endereço abaixo.
        Dependendo da legislação aplicável, você pode solicitar acesso, correção, exclusão, restrição ou
        portabilidade, opor-se ao tratamento baseado em legítimo interesse e revogar o consentimento sem afetar
        a licitude do tratamento anterior. Esses direitos têm limites legais, que explicaremos
        se forem aplicáveis. Não tomamos decisões sobre você com efeitos jurídicos ou efeitos igualmente significativos
        exclusivamente com base em tratamento automatizado.
      </p>
      <ul>
        <li><strong>Dados locais:</strong> Suas viagens salvas ficam disponíveis no Mapvoy. Não mantemos uma cópia remota da sua Fototeca nem do seu banco de dados de viagens e não podemos apagar esses registros locais de um servidor. Gerencie-os no seu dispositivo usando os controles abaixo.</li>
        <li><strong>Exclusão:</strong> Use Ajustes → Controle de dados para os controles locais ou remova o App. A desinstalação pelo recurso “Desinstalar App” preserva os dados. Nenhuma dessas ações apaga fotos, exportações/backups externos, assinaturas da Apple, registros de compras ou diagnósticos já recebidos pelos provedores. As solicitações dirigidas a nós dizem respeito apenas aos registros que de fato mantemos ou que provedores tratam em nosso nome, como correspondência de suporte, registros de compras ou diagnósticos. Nós as atendemos de acordo com os direitos e os deveres de retenção aplicáveis; explicaremos se nenhum registro correspondente for mantido ou se houver uma exigência legal de retenção. Solicitações sobre conta/pagamento da Apple também podem ser dirigidas à Apple.</li>
        <li><strong>Exportação:</strong> Ajustes → Controle de dados → Exportar dados oferece dados selecionados em JSON, CSV ou GPX. Esses arquivos não são um backup completo restaurável e não incluem os arquivos originais das fotos nem todas as edições/ajustes. Nas versões que contêm a atualização de privacidade, o recurso separado Backup e restauração preserva os registros pessoais compatíveis; ele não copia os arquivos originais do app Fotos nem todas as preferências.</li>
        <li><strong>Controles de compartilhamento:</strong> Ajustes → Privacidade e Segurança → Compartilhar análise de uso / Compartilhar relatórios de falhas. Desativá-los interrompe o compartilhamento correspondente; não apaga os relatórios recebidos anteriormente.</li>
      </ul>
      <p>
        Para solicitações de direitos na UE/no Reino Unido, respondemos sem demora injustificada e, normalmente, em até um mês
        civil. Quando a legislação permitir uma prorrogação por complexidade ou por múltiplas solicitações, podemos prorrogar
        por até mais dois meses e explicaremos o motivo dentro do mês inicial. Podemos pedir
        informações proporcionais para verificar sua identidade ou identificar os registros de instalação relevantes.
        Não envie por e-mail sua Fototeca ou seu histórico completo de localização apenas para fazer uma solicitação.
      </p>
      <p>
        Para solicitações de acesso e correção no Canadá, respondemos dentro do prazo exigido pela
        lei federal ou provincial aplicável, normalmente 30 dias. Para solicitações de acesso e correção
        em Quebec, respondemos por escrito em até 30 dias. Explicamos qualquer recusa e o processo de
        revisão disponível. Uma prorrogação só se aplica quando a lei pertinente a permitir e dermos
        o aviso exigido. Você pode entrar em contato conosco em inglês ou francês.
      </p>
      {/* 审校：§7 / §10 “privacy officer” 译为「responsável pela privacidade」。LGPD art. 41 要求 controlador 指定 encarregado（DPO）并公开其身份与联系方式；原文未将其称为 encarregado，本稿不擅自定性。是否需要在英文源明确列出 encarregado，请法务确认。 */}
      <p>
        Para apresentar uma reclamação de privacidade, inclusive a partir de Quebec, envie um e-mail ao nosso responsável pela privacidade no
        endereço abaixo e descreva sua preocupação. Investigamos de forma adequada, mantemos você a par
        do andamento e comunicamos o resultado sem demora injustificada. Para reclamações sobre proteção de dados
        no Reino Unido, confirmamos o recebimento em até 30 dias. Não é necessário nenhum formulário especial nem serviço pago.
      </p>
      {/* 审校：§7 投诉机构清单不含巴西 ANPD（Autoridade Nacional de Proteção de Dados），照译未增补；巴西用户亦可向 Procon / consumidor.gov.br 投诉。是否在英文源补列，请法务决定。 */}
      <p>
        Você pode apresentar uma reclamação à autoridade de proteção de dados local ou buscar uma medida judicial. No Reino Unido,
        entre em contato com o <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">Information Commissioner’s Office</a>;
        na Irlanda, entre em contato com a <a href="https://www.dataprotection.ie/en/individuals/exercising-your-rights/complaints-handling-investigations-and-enforcement-individuals" target="_blank" rel="noreferrer">Data Protection Commission</a>.
        Você também pode entrar em contato com a <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer">CNIL (França)</a>,{' '}
        a <a href="https://cnpd.public.lu/en/particuliers/faire-valoir/formulaire-plainte.html" target="_blank" rel="noreferrer">CNPD (Luxemburgo)</a>,{' '}
        o <a href="https://idpc.org.mt/for-individuals/" target="_blank" rel="noreferrer">IDPC (Malta)</a>,{' '}
        o <a href="https://www.edoeb.admin.ch/en" target="_blank" rel="noreferrer">FDPIC (Suíça)</a> ou a autoridade federal ou provincial canadense competente.
        Você não precisa renunciar a esses direitos para entrar em contato conosco primeiro.
      </p>
      <p>
        Para dúvidas: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <p>
        Para solicitações de acesso ou correção nos termos da Privacy Act da Nova Zelândia, tomaremos e comunicaremos
        nossa decisão assim que for razoavelmente possível e em até 20 dias úteis, salvo se houver uma prorrogação
        legal. Se prorrogarmos esse prazo, avisaremos você dentro desses 20 dias úteis,
        explicaremos o motivo e o novo prazo e informaremos como apresentar uma reclamação ao{' '}
        <a href="https://www.privacy.org.nz/your-rights/making-a-complaint/" target="_blank" rel="noreferrer">Privacy Commissioner da Nova Zelândia</a>.
      </p>
      <h2>8. Segurança dos dados</h2>
      <ul>
        <li>Suas fotos, localizações e dados de viagens são armazenados no seu dispositivo, protegidos pelo isolamento de sandbox do iOS.</li>
        <li>Todo o tráfego de rede que o Mapvoy realiza usa HTTPS/TLS.</li>
        <li>Limitamos o compartilhamento fora do dispositivo às finalidades descritas acima. Nenhum método de armazenamento ou transmissão é isento de riscos. Mantenha seu dispositivo, seus backups e seus registros de localização exportados em segurança e verifique o destino antes de compartilhar.</li>
      </ul>

      <h2>9. Alterações nesta política</h2>
      <p>
        Podemos atualizar esta Política de Privacidade. A data de “Última atualização” no topo refletirá a alteração mais recente.
        Alterações relevantes serão comunicadas por meio de aviso no app.
      </p>

      <h2>10. Contato</h2>
      <p>
        Nosso responsável pela privacidade trata de dúvidas e solicitações sobre proteção de dados, inclusive as provenientes de
        Singapura. Você pode entrar em contato com essa pessoa pelo e-mail <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      {/* 审校：§10 “Controller” 译为 LGPD 用语「Controlador」（LGPD art. 5º VI；葡语版 GDPR 作 responsável pelo tratamento）。 */}
      <p>
        <strong>E-mail:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>Controlador:</strong> Vertex Horizon Inc.<br />
        <strong>Endereço postal:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>Telefone comercial:</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        Constituída em Delaware, Estados Unidos, em 17 de fevereiro de 2026. Órgão de registro:
        Delaware Secretary of State, Division of Corporations. Número de registro em Delaware (file number): 10514361.
        Representada por Guikai Huang, presidente e diretor-executivo (President and Chief Executive Officer).
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/terms/pt-br')} navigate={navigate}>Termos de Uso</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>Suporte</NavLink>
        </span>
      </div>
    </article>
  )
}
