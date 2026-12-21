import OptionalTransferDetails from './OptionalTransferDetails.jsx'
import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：韩语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）；2026-12-20 按英文源修订同步：§4.2 EU/EEA、英国传输依据，条款版本号与菜单路径，Apple Account。
 *
 * 发布条件：韩国法务审校通过、删除本页的 LegalDraftNotice、routeMetadata.js 里 privacyKo 的 draft 改为 false，
 * 三者都完成后才算发布。英文 Privacy.jsx 是事实与义务的权威来源；本页只是它的译本，不增删、不改写法律实质，
 * 也不按韩国法「本地化」内容（不新增 개인정보 보호법 专属条款，也不删除针对其他国家的段落）。
 *
 * 用语：합니다체；法律术语按 개인정보 보호법 规范用语（개인정보처리자、정보주체、처리 목적、제3자 제공、처리위탁、
 * 국외 이전、열람·정정·삭제·처리정지 요구），GDPR 专属概念（정당한 이익、처리 제한、이동권 등）沿用 GDPR 韩文通行译法。
 * App 菜单名取自 App 韩语界面（Localization *.xcstrings 的 ko 值）。正文里的「审校：」JSX 注释为法务审校项。
 */
export default function PrivacyKo({ navigate }) {
  return (
    <article className="c-doc" lang="ko">
      <header>
        <h1>개인정보 처리방침</h1>
        <div className="c-doc-meta">
          <span><strong>최종 업데이트:</strong> 2026년 12월 20일</span>
          <span><strong>시행일:</strong> 2026년 10월 1일</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/privacy">기계 번역 초안으로, 법무 검토 전이며 아직 효력이 없습니다. 현재는 영문판이 적용됩니다.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>앱 이름:</strong> Mapvoy. 제공자는 Vertex Horizon Inc.입니다.</p>

      <LegalLanguageLinks group="privacy" current="privacyKo" navigate={navigate} />

      <p>
        Mapvoy는 <strong>Vertex Horizon Inc.</strong>(이하 “당사”)가 만듭니다.
        본 개인정보 처리방침은 Mapvoy가 어떤 데이터를 수집하고, 이를 어떻게 이용하며,
        이용자에게 어떤 선택권이 있는지 설명합니다.
      </p>
      <p>
        <strong>버전 안내:</strong> 설치된 버전에 따라 개인정보 보호 제어 기능과 공유 기본값이 다를 수 있습니다.
        아래의 동작 설명은 기존 버전 1.1과 개인정보 보호 업데이트가 포함된 버전을 구분합니다.
        설치된 앱 버전과 공유 설정을 확인하십시오. 본 고지를 업데이트해도 이전에 설치된 앱의
        동작은 바뀌지 않습니다.
      </p>

      {/* 审校：开头摘要——英文原句「Firebase and Sentry for diagnostics, and optional usage analytics」未写明可选使用分析由谁提供（实际为 Firebase Analytics，见 §2.3）。译文保留原句的并列结构（「진단에는 Firebase와 Sentry를, … 선택 사항인 사용 분석도 이용합니다」），没有自行补出提供方，避免暗示 Sentry 做使用分析；是否补写由英文源决定。 */}
      <div className="c-doc-summary">
        <strong>요약:</strong> Mapvoy는 개인정보 보호를 우선하는 앱입니다.
        당사는 이용자의 사진 보관함이나 기기 내 여행 데이터베이스를 저장하는 백엔드를 운영하지 않으며,
        그 원격 사본도 보유하지 않습니다. 지도 및 주소 요청은 Apple 서비스가
        처리합니다. 당사는 구입에는 Apple과 RevenueCat을, 진단에는 Firebase와
        Sentry를 이용하며, 선택 사항인 사용 분석도 이용합니다. 이들 서비스는 기술적
        식별자와 아래에 설명된 정보를 받습니다. 당사는 이용자의 Apple 계정이나 결제 정보를 받지 않습니다.
      </div>

      <h2>1. 기기에서 처리하는 정보</h2>
      <p>
        Mapvoy를 사용하면 앱이 기기에서 다음 데이터를 읽습니다.{' '}
        <strong>사진 보관함과 여행 데이터베이스는 기기에 저장됩니다</strong>:
      </p>

      <h3>1.1 사진 보관함 메타데이터</h3>
      {/* 审校：§1.1 / §4.3 / §7——「Offloading the App」译为「앱 정리(오프로드)」，对应韩语 iOS 设置里的官方名称「앱 정리하기」，括号保留通行外来语便于理解；「remove the App」译为「앱 제거」。 */}
      <ul>
        <li><strong>처리 항목:</strong> 사진에 포함된 GPS 좌표(위도/경도), 촬영 시각, 카메라 정보(EXIF 메타데이터).</li>
        <li><strong>처리 목적:</strong> 사진을 지구본 위에 표시하고 여행을 자동으로 감지하기 위함입니다.</li>
        <li><strong>저장 및 요청:</strong> 사진 메타데이터는 Mapvoy의 기기 내 데이터베이스에 저장됩니다. 장소 세부 정보나 지도를 요청하면 Apple의 지오코딩 및 지도 서비스가 요청에 응답하는 데 필요한 좌표 또는 지도 영역을 받을 수 있습니다.</li>
        <li><strong>보유 기간:</strong> 기기 내 기록을 삭제하거나 앱을 제거할 때까지입니다. 앱을 정리(오프로드)하면 앱의 문서와 데이터는 유지됩니다. 앱을 제거해도 Apple ‘사진’ 앱의 원본, 다른 곳에 저장한 내보내기 파일, 기기·시스템 백업에 있는 사본은 지워지지 않으므로, 이들은 Apple 또는 이용자가 선택한 저장소 제공자를 통해 별도로 관리하십시오.</li>
        <li><strong>이미지 데이터:</strong> Mapvoy는 탐색, 기기 내 장면·품질 분석, 하이라이트를 위해 Apple의 PhotoKit을 통해 사진에 접근합니다. 필요한 경우 Apple ‘사진’ 앱이 iCloud 사진을 다운로드할 수 있습니다. ‘제한된 접근’을 선택하면 앱이 이용할 수 있는 사진이 제한됩니다. 당사는 사진 보관함을 당사 서버에 업로드하지 않습니다. 이용자가 시작하는 내보내기나 공유는 이용자가 제어합니다.</li>
      </ul>

      <h3>1.2 기기 위치</h3>
      <ul>
        <li><strong>처리 항목:</strong> 지도에 현재 위치를 표시하는 등 위치 기능을 사용할 때의 현재 위치. iOS에서 ‘정확한 위치’를 켜면 정밀한 위치일 수 있으며, 그렇지 않으면 iOS가 대략적인 위치를 제공합니다.</li>
        <li><strong>처리 목적:</strong> 지구본에 현재 위치를 표시하기 위함입니다.</li>
        <li><strong>처리 방식:</strong> 앱은 위치를 기기에서 이용하며, 이용자가 해당 기능을 사용할 때 Apple 지도 및 지오코딩 서비스가 위치 또는 지도 영역 요청을 처리할 수 있습니다.</li>
        <li><strong>권한:</strong> Mapvoy는 ‘앱을 사용하는 동안’ 권한만 요청합니다. ‘항상’ 권한이나 백그라운드 위치는 요청하지 않습니다. 위치 권한과 정확도는 iOS 설정에서 변경할 수 있습니다.</li>
      </ul>

      <h3>1.3 마이크 및 음성 인식(선택 사항)</h3>
      <ul>
        <li><strong>처리 항목:</strong> 여정 검색을 위한 음성 입력.</li>
        <li><strong>처리 목적:</strong> 음성으로 말한 검색어를 검색으로 변환하기 위함입니다.</li>
        <li><strong>처리 방식 및 버전 구분:</strong> 기존 버전 1.1은 기기 내 인식을 요구하지 않고 Apple 음성 인식을 사용하므로 Apple이 서버에서 오디오를 처리할 수 있습니다. 개인정보 보호 업데이트가 포함된 버전에서는 음성 검색에 현재 언어에 대한 Apple의 기기 내 인식 지원이 필요하며, 오디오는 기기에서 처리됩니다. 이를 사용할 수 없으면 키보드로 검색하십시오. 앱은 서버 인식으로 전환하지 않습니다. Apple의 음성 서비스에는 Apple의 개인정보 보호 조건이 적용됩니다.</li>
        <li><strong>권한:</strong> 마이크 버튼을 탭한 경우에만 요청합니다.</li>
      </ul>

      <h3>1.4 AI 생성 콘텐츠(Apple Foundation Models)</h3>
      <ul>
        <li><strong>처리 항목:</strong> 사용 가능한 경우 Mapvoy는 Apple의 기기 내 Foundation Models를 사용하여 기기 내 여행 정보로부터 여정 이야기를 생성합니다.</li>
        <li><strong>처리 목적:</strong> 각 여행에 대한 시적인 요약을 작성하기 위함입니다.</li>
        <li><strong>처리 위치:</strong> 이 생성은 이용자의 기기에서 실행됩니다. Mapvoy는 프롬프트, 사진, 여행 데이터베이스를 클라우드 AI 서비스로 보내지 않습니다. 생성된 텍스트나 내보낸 콘텐츠를 다른 앱과 공유할지는 이용자가 선택할 수 있습니다.</li>
        <li><strong>사용 조건:</strong> 생성형 텍스트에는 iOS 26 이상, 지원되는 기기, 그리고 이용자의 언어와 지역에서 사용 가능하며 모델이 준비된 Apple Intelligence가 필요합니다. 그렇지 않으면 Mapvoy는 기기 내 템플릿 요약을 사용합니다. Pro는 Apple Intelligence를 활성화하지 않습니다.</li>
      </ul>

      <h2>2. 기기 밖으로 전송되는 정보(제한적)</h2>

      <h3>2.1 충돌 및 오류 진단(Firebase Crashlytics 및 Sentry)</h3>
      <ul>
        <li><strong>처리 항목:</strong> 충돌 추적 정보, 치명적이지 않은 오류, 앱 멈춤, 앱 및 운영체제 버전, 기기 정보, 설치 식별자, 그리고 현재 화면과 네트워크 요청 진단 같은 기술적 맥락.</li>
        <li><strong>처리 목적:</strong> 장애를 진단하고 안정성을 높이기 위함입니다. 보고서는 특정 설치 또는 기기와 연결될 수 있습니다.</li>
        <li><strong>선택권:</strong> 기존 버전 1.1에서는 저장된 이용자 설정에 따르되 충돌 보고가 기본적으로 켜져 있습니다. 개인정보 보호 업데이트가 포함된 버전에서는 App Store 버전의 충돌 보고가 기본적으로 꺼져 있으며, 공유하려면 이용자의 명시적인 동의(옵트인)가 필요합니다. ‘설정 → 개인정보 보호 및 보안’에서 ‘충돌 보고서 공유’를 변경할 수 있습니다. 이를 끄면 이후의 해당 공유가 중단되지만, 이미 수신된 보고서는 삭제되지 않습니다.</li>
        <li><strong>개인정보 보호 업데이트 후의 동작:</strong> 이전의 기본 켜짐 설정은 동의로 간주되지 않습니다. Firebase는 분석 및 충돌 수집이 비활성화된 상태로 초기화되며, 각각의 명시적 공유 선택과 대기 중인 데이터의 정리가 수집을 제어합니다. SDK 초기화가 서비스 트래픽이 전혀 없다는 약속은 아닙니다. 기기 내 진단 기록은 기기에 존재한다는 이유만으로 자동 업로드되지 않습니다.</li>
        <li><strong>이미지:</strong> App Store 버전에서는 Session Replay가 비활성화되어 있습니다. Mapvoy는 이러한 보고서에 사진 보관함 이미지를 첨부하지 않습니다.</li>
        <li><strong>제공자:</strong> <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase</a> 및 <a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Sentry</a>.</li>
      </ul>

      <h3>2.2 성능 진단</h3>
      <ul>
        <li><strong>처리 항목:</strong> 실행 및 작업 소요 시간, 네트워크 지연 시간, 리소스 사용량, 기기/앱 정보. 버전 1.1은 연결 IP 기반의 대략적인 지리적 구분을 포함하여 Firebase Performance를 사용할 수 있습니다. 개인정보 보호 업데이트가 포함된 버전에서는 Firebase Performance의 자동 수집과 계측이 영구적으로 비활성화되어 있습니다.</li>
        <li><strong>제공자:</strong> 버전 1.1은 Firebase Performance와 샘플링된 Sentry 성능 추적을 사용할 수 있습니다. 개인정보 보호 업데이트가 포함된 버전에서는 Sentry의 자동 성능 추적과 앱이 생성하는 성능 추적, 그리고 Session Replay가 비활성화되어 있습니다. Apple MetricKit 진단과 기기 내 성능 기록은 기기에서 처리되며, 선택된 기술적 성능 요약은 선택적 분석 채널을 이용합니다.</li>
        <li><strong>선택권:</strong> 기존 App Store 버전 1.1과 개인정보 보호 업데이트가 포함된 버전 모두에서, 명시적으로 저장된 설정에 따르되 사용 분석 및 성능 공유는 기본적으로 꺼져 있습니다. ‘설정 → 개인정보 보호 및 보안’에서 ‘사용 분석 공유’를 변경할 수 있습니다. 이를 끄면 이후의 해당 공유가 중단되고 대기 중인 앱 이벤트가 폐기되지만, 제공자가 이미 받은 데이터가 삭제되거나 이미 전달된 요청이 회수되지는 않습니다.</li>
      </ul>

      <h3>2.3 사용 분석(Firebase Analytics)</h3>
      <ul>
        <li><strong>처리 항목:</strong> 기능 상호작용, 온보딩 및 구독 이벤트, 구입 이벤트, 앱 환경설정, 앱 인스턴스 및 기기 식별자, 네트워크 연결에서 도출한 대략적인 위치. 이러한 이벤트에는 사진 보관함 이미지나 여행 데이터베이스 구축에 사용되는 정밀 GPS 필드가 포함되지 않습니다.</li>
        <li><strong>처리 목적:</strong> 기능 이용 현황을 파악하고 앱을 개선하기 위함입니다. 이벤트는 동일한 앱 설치 또는 기기와 연결될 수 있습니다.</li>
        <li><strong>선택권:</strong> App Store 버전에서는 기본적으로 꺼져 있으며, ‘설정 → 개인정보 보호 및 보안’에서 ‘사용 분석 공유’를 변경할 수 있습니다.</li>
      </ul>

      <h3>2.4 구입(Apple 및 RevenueCat)</h3>
      <ul>
        <li><strong>처리 항목:</strong> 결제는 Apple이 처리합니다. RevenueCat은 구입/거래 내역과 구독 상태, 그리고 StoreKit 앱 계정 토큰으로도 사용되는 무작위로 생성된 영구 앱 사용자 ID를 받습니다. 버전 1.1은 빌드 종류, 광역 지역, 진단 집단(cohort) 구독자 속성도 전송하며, 개인정보 보호 업데이트가 포함된 버전에서는 Mapvoy가 정의한 이러한 구독자 속성이 제거됩니다. RevenueCat과 Apple의 SDK는 여전히 서비스 운영에 필요한 일반적인 앱, 기기, 스토어프런트/국가, 연결 정보를 받을 수 있습니다.</li>
        <li><strong>처리 목적:</strong> 구입 검증, 구입 항목 복원, 구독 관리, 구독 분석.</li>
        <li><strong>선택권:</strong> 구입 서비스는 선택 사항인 사용 분석 스위치와 별개로 작동합니다. 당사는 이용자의 Apple 계정, 결제 카드 정보, 청구지 주소를 받지 않습니다.</li>
      </ul>

      <p>
        온디맨드 구입 동기화 업데이트 이전 버전에서는 Mapvoy가 시작될 때 구입 서비스가
        초기화됩니다. 이 경우 Mapvoy Pro를 구입하지 않았더라도 RevenueCat이 영구 앱 사용자 ID와
        앱, 기기, 연결에 관한 기술 정보를 받을 수 있습니다. 해당 업데이트가 포함된 버전에서는
        StoreKit이 기기 내 이용 권한을 확인하고, 검증된 거래가 기록되거나 이용자가 명시적으로
        구입 항목을 복원할 때 RevenueCat이 초기화됩니다. 완료되지 않은 검증된 거래가 전달되는
        경우에는 앱 실행 시에도 초기화될 수 있습니다. 이들 서비스는 선택 사항인 사용 분석과 별개로
        작동하며, 사진 보관함이나 기기 내 여행 데이터베이스를 RevenueCat에 보내지 않습니다.
      </p>

      <h3>2.5 앱 구성(Firebase Remote Config)</h3>
      <p>
        Firebase Remote Config는 기능 설정과 실험을 제공하기 위해 앱, 운영체제, 언어, 국가/지역, 설치
        정보를 받습니다. 기존 버전 1.1에서는 선택 사항인 분석이 꺼져 있어도
        구성 요청이 발생할 수 있습니다. 개인정보 보호 업데이트가 포함된 버전에서는 원격
        가져오기와 실시간 구성 업데이트에 사용 분석 동의가 필요합니다. 대기 중인 데이터의 정리와 현재 동의 여부가 수집을 제어하며,
        초기화 자체가 SDK 서비스 트래픽이 전혀 없다는 약속은 아닙니다. 사용 분석이 비활성화되었거나 동의가 철회된 경우, 앱은 기기 내/기본
        기능 설정을 사용하고 새로운 가져오기와 실시간 업데이트를 중단합니다. 이미 진행 중인 요청은 여전히 제공자에게 도달할 수 있으며, 철회 후 수신된 결과는 무시됩니다. 사진 보관함이나 여행 데이터베이스는 포함되지 않습니다.
      </p>

      <h3>2.6 공개 지도 리소스 및 지원</h3>
      <p>
        Mapvoy는 미국(US East)에 있는 Backblaze B2 저장소에서 공개 지형 및 이미지 파일을
        다운로드합니다. 이러한 요청 시 이용자의 IP 주소, 요청한 리소스, 일반적인 연결 정보가
        호스팅 제공자에게 노출됩니다. 지도 파일을 다운로드해도 사진 보관함이나 기기 내 여행
        데이터베이스가 업로드되지는 않습니다. 이용자가 당사에 이메일을 보내면 당사는 이용자의
        이메일 주소, 메시지 및 이용자가 보내기로 선택한 첨부 파일을 받습니다. 요청 해결에 필요한
        내용만 보내 주십시오.
      </p>
      <p>
        당사의 회사 및 제품 웹사이트는 GitHub Pages에서 호스팅되며, GitHub Pages는 보안을 위해
        방문자의 IP 주소를 기록합니다. 당사 지원 이메일로 보낸 메시지는 Google의 이메일 서비스를
        통해 전달됩니다. 이들 제공자는 미국 및 그 밖에 자신이 운영하는 국가에서 서비스 정보를
        처리할 수 있으며, 당사 담당자의 소재지가 모든 처리 장소를 결정하는 것은 아닙니다.
      </p>

      <h2>3. 수집하지 않는 정보</h2>
      <p>당사는 다음을 수집하지 않습니다.</p>
      <ul>
        <li>앱 이용을 위한 이름, 이메일 주소, 전화번호. 단, 이메일로 지원을 요청하는 경우 당사는 그 주소와 이용자가 보내기로 선택한 정보를 받습니다</li>
        <li>사용자 계정(Mapvoy는 로그인이 필요하지 않습니다)</li>
        <li>연락처 또는 소셜 네트워크 데이터</li>
        <li>브라우징 기록 또는 이용자가 사용하는 다른 앱</li>
        <li>당사 서버상의 사진 보관함(사진은 기기에서 접근 및 처리됩니다)</li>
        <li>앱 간 또는 웹사이트 간 추적 식별자(IDFA)</li>
        <li>백그라운드에서 지속적으로 수집되는 정밀한 위치</li>
      </ul>

      <h2>4. 제3자 서비스</h2>
      {/* 审校：§4 引言——「processors acting for us」译为「당사를 위해 처리하는 수탁자」，对应 개인정보 보호법 的「처리위탁 / 수탁자」概念（GDPR 韩文本作「처리자」）；「also determine their own processing purposes」的提供方（如 Apple）在 개인정보 보호법 下可能更接近「제3자 제공」，但英文未作此定性，译文只照译「자체 처리 목적도 결정」，未新增제3자 제공 / 처리위탁 的逐项告知（PIPA 第26条、第17条）。是否需要为韩国补写，请法务判断并改英文源。 */}
      <p>
        Mapvoy는 아래 서비스를 이용합니다. 당사는 당사를 위해 처리하는 수탁자와 관련된 요청을
        포함하여, 당사가 결정하는 개인정보의 처리 목적과 처리에 대한 책임을 계속 집니다. 결제 및
        계정 서비스에 관한 Apple처럼 일부 제공자는 자체 처리 목적도 결정하며, 그 처리는 해당 제공자의
        방침에서 설명합니다. 제공자를 열거한다고 해서 당사의 책임이 이전되거나 이용자의 권리가
        제한되지는 않습니다.
      </p>

      <table>
        <thead>
          <tr>
            <th>서비스</th>
            <th>목적</th>
            <th>개인정보 처리방침</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Apple App Store</strong></td>
            <td>배포, 앱 내 구입</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Apple 개인정보 보호</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Crashlytics</strong></td>
            <td>충돌 보고(§2.1 참조)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase 개인정보 보호</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Analytics</strong></td>
            <td>사용 및 구입 분석(§2.3 참조)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase 개인정보 보호</a></td>
          </tr>
          <tr>
            <td><strong>Google Firebase Performance 및 Remote Config</strong></td>
            <td>성능 진단 및 앱 구성(§2.2 및 §2.5 참조)</td>
            <td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Firebase 개인정보 보호</a></td>
          </tr>
          <tr>
            <td><strong>Sentry</strong></td>
            <td>충돌, 오류 및 성능 진단</td>
            <td><a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Sentry 개인정보 보호</a></td>
          </tr>
          <tr>
            <td><strong>RevenueCat</strong></td>
            <td>구입 및 구독 관리와 분석</td>
            <td><a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noreferrer">RevenueCat 개인정보 보호</a></td>
          </tr>
          <tr>
            <td><strong>Apple 지도(Apple Maps) 및 지오코딩</strong></td>
            <td>지도 및 주소 요청</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Apple 개인정보 보호</a></td>
          </tr>
          <tr>
            <td><strong>Backblaze B2</strong></td>
            <td>공개 지형 및 이미지 다운로드(§2.6 참조)</td>
            <td><a href="https://www.backblaze.com/company/policy/privacy" target="_blank" rel="noreferrer">Backblaze 개인정보 보호</a></td>
          </tr>
          <tr>
            <td><strong>GitHub Pages</strong></td>
            <td>웹사이트 호스팅 및 보안 로그(§2.6 참조)</td>
            <td><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noreferrer">GitHub 개인정보 보호</a></td>
          </tr>
          <tr>
            <td><strong>Google 이메일 서비스</strong></td>
            <td>지원 관련 서신 전달(§2.6 참조)</td>
            <td><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google 개인정보 보호</a></td>
          </tr>
          <tr>
            <td><strong>Apple MetricKit</strong></td>
            <td>성능 지표(§2.2 참조)</td>
            <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Apple 개인정보 보호</a></td>
          </tr>
        </tbody>
      </table>

      <h3>4.1 처리 목적 및 법적 근거</h3>
      {/* 审校：§4.1——本节只针对 EU / 英国法。「performance of contract」译「계약 이행」、「legitimate interest」译「정당한 이익」、「consent」译「동의」、「legal obligation」译「법적 의무」，均为 GDPR 韩文通行译法；개인정보 보호법 第15条的处理依据（如「계약 체결·이행을 위하여 불가피하게 필요한 경우」「정당한 이익」需「명백히 정보주체의 권리보다 우선」）措辞不同，译文未改写成 PIPA 依据，也未新增韩国适用的处理依据。 */}
      <p>
        EU 또는 영국의 개인정보 보호법이 적용되는 경우, 당사가 결정하는 처리 목적에는 다음 근거가
        적용됩니다. iOS 권한은 기기 접근을 제어할 뿐이며, 그 자체로 법적 근거나 위에서 설명한
        별도의 공유 선택을 대체하지 않습니다.
      </p>
      <ul>
        <li><strong>요청한 앱 기능:</strong> 기기 내 사진/여행 데이터, 요청한 지도, 선택한 내보내기의 처리는 이용자와의 계약에 따라 이용자가 요청한 기능을 제공하는 데 필요합니다.</li>
        <li><strong>구입 및 복원:</strong> 거래 식별자와 이용 권한 정보는 계약을 이행하고 Pro를 제공하거나 복원하기 위해 처리됩니다. 관련 회계법 또는 그 밖의 법률에 따라 요구되는 기록은 해당 법적 의무를 준수하기 위해 처리됩니다. Apple은 자체 결제 및 계정 처리의 근거를 스스로 결정합니다.</li>
        <li><strong>개인정보 보호 업데이트가 포함된 버전의 선택적 분석, 성능 공유, 구성 실험:</strong> 이용자의 동의. 기기 내 핵심 기능을 잃지 않고 설정에서 동의를 철회할 수 있으며, 철회는 철회 전에 적법하게 이루어진 처리에 영향을 미치지 않습니다.</li>
        <li><strong>충돌/오류 공유:</strong> 개인정보 보호 업데이트가 포함된 버전은 이용자의 명시적 동의를 근거로 합니다. 버전 1.1은 장애를 진단하고 앱 안정성을 유지하려는 당사의 정당한 이익을 위해 기본 켜짐·옵트아웃 방식의 설정을 사용하며, 이용자는 이에 반대하여 이를 끌 수 있습니다. 이 이전 기본값은 동의로 설명되지 않습니다.</li>
        <li><strong>이전 구성 및 보안:</strong> 버전 1.1의 구성은 기능 설정을 제공하려는 당사의 정당한 이익에 근거합니다. 앱 보호와 남용 대응은 이용자의 권리와 비교·형량한 당사의 정당한 이익에 근거합니다. 개인정보 보호 업데이트가 포함된 버전에서 원격 구성과 실험은 선택 사항이며 위에서 설명한 대로 동의에 근거합니다. 당사는 이를 앱 이용에 필요한 것으로 분류하지 않습니다.</li>
        <li><strong>지원:</strong> 앱 또는 구독 관련 요청에 대한 응답은 계약에 따라 이용자를 지원하는 데 필요하며, 그 밖의 서신은 문의에 응답하려는 당사의 정당한 이익에 근거합니다. 법적 의무를 준수하거나 법적 청구에 대응하는 데 필요한 경우 기록을 보관합니다.</li>
      </ul>

      <h3>4.2 처리 장소 및 국외 이전 보호조치</h3>
      {/* 审校：§4.2——「Transfer Safeguards」译为「국외 이전 보호조치」（개인정보 보호법 第28条之8 用语）；「standard contractual clauses」译「표준계약조항」；「Swiss–U.S. Data Privacy Framework」保留英文名并加韩文说明「스위스–미국 데이터 프라이버시 프레임워크」。本节只描述瑞士及 EU/EEA、英国出境安排，未新增 PIPA 第28条之8 要求的韩国出境告知事项（移转国家、时间与方法、接收方名称与联系方式等）。 */}
      <p>
        Vertex Horizon Inc.는 미국에 소재합니다. 당사의 개인정보 및 지원 담당 연락처는
        미국에 있으며, 이메일 제공자는 다른 국가에서 메시지를 처리할 수 있습니다.
        RevenueCat, Inc.는 미국에서 당사의 구입 및 이용 권한 서비스를
        제공합니다. 이러한 서비스의 일환으로 이용자의 사진 보관함과 기기 내 여행 데이터베이스가
        당사나 RevenueCat에 업로드되지는 않습니다.
      </p>
      <p>
        Sentry 진단이 활성화된 경우 보고서는 미국에 저장됩니다. Sentry의
        서비스 및 기술 지원 계열사도 오스트리아, 캐나다, 네덜란드에서 관련 정보를 처리할 수
        있습니다. Sentry라는 상호로 영업하는 Functional Software, Inc.는 현재 해당되는 미국 내 처리에 대해{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Swiss–U.S. Data Privacy Framework</a>(스위스–미국 데이터 프라이버시 프레임워크)에 참여하고 있습니다.
        당사의 Sentry 데이터 처리 계약에는 해당 프레임워크가 이전을 포괄하지 않는 경우의 대비책으로
        스위스 법에 맞게 조정된 표준계약조항이 포함되어 있습니다.
      </p>
      <p>
        스위스에서 미국의{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a>로의 해당 이전은 Swiss–U.S. Data Privacy Framework에 근거합니다.
        스위스에서 Backblaze, Inc. 및 RevenueCat, Inc.로의 제한된 이전에는 각각{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">Backblaze의 데이터 처리 부속서</a> 및{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">RevenueCat의 데이터 처리 부속서</a>에
        포함된, 스위스에 맞게 조정된 유럽연합 집행위원회의 표준계약조항이 적용됩니다.
        이러한 조치는 모든 처리 장소가 미국 프레임워크의 적용을 받는다거나
        Vertex Horizon Inc. 자체가 인증을 받았다는 의미가 아닙니다.
      </p>
      {/* 审校：§4.2 EU/EEA、英国到美国传输段为 2026-12-20 英文源新增，机翻待审。 */}
      <p>
        EU/EEA 또는 영국의 개인정보 보호법이 적용되는 경우, 미국에 있는 수령자로의 이전에는 다음과 같은 보호조치가
        적용됩니다.{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5780" target="_blank" rel="noreferrer">Google LLC</a>(Firebase, Google Analytics 및 당사 지원 관련 서신을 전달하는 Google Workspace 이메일 서비스 관련) 및{' '}
        <a href="https://www.dataprivacyframework.gov/participant/5869" target="_blank" rel="noreferrer">Functional Software, Inc. (Sentry)</a>로의 해당 이전은
        EU–U.S. Data Privacy Framework(EU–미국 데이터 프라이버시 프레임워크)에 근거하며, 영국 데이터의 경우 그
        UK Extension(영국 확장)에 근거합니다. 이들 제공자와 당사 간의 데이터 처리 약관에는 해당 프레임워크가 이전에
        적용되지 않는 경우의 대비책으로 유럽연합 집행위원회의 표준계약조항이 포함되어 있으며, 영국 데이터에는 영국 국제
        데이터 이전 부속서(UK International Data Transfer Addendum)가 함께 적용됩니다.
        공개 지도 파일 다운로드를 위한 Backblaze, Inc.로의 이전에는{' '}
        <a href="https://www.backblaze.com/company/policy/dpa-module-2" target="_blank" rel="noreferrer">Backblaze의 데이터 처리 부속서</a>에 따라 유럽연합 집행위원회의 표준계약조항이 적용되며, 영국
        데이터의 경우 영국 부속서(UK Addendum)에 따라 수정된 조항이 적용됩니다. RevenueCat, Inc.는 해당 프레임워크에 참여하지 않습니다. EU/EEA에서
        RevenueCat으로의 이전에는 유럽연합 집행위원회의 표준계약조항이, 영국에서의 이전에는 해당 조항에 대한 영국
        부속서(UK Addendum)가 적용되며, 이는{' '}
        <a href="https://www.revenuecat.com/dpa" target="_blank" rel="noreferrer">RevenueCat의 데이터 처리 부속서</a>에 포함되어 있습니다.{' '}
        <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">Apple의 개인정보 처리방침</a>에 따르면 EEA, 영국 및 스위스에 있는
        개인의 개인정보에 대한 개인정보처리자(컨트롤러)는 아일랜드의 Apple Distribution International Limited이며, Apple의
        국외 이전에는 표준계약조항이 적용됩니다. 이러한 조치는 Vertex Horizon Inc. 자체가 Data Privacy Framework에 따른
        인증을 받았다는 의미가 아닙니다. 이용자의 사진 보관함, 기기 내 여행 데이터베이스, 기기 내 Foundation Models 처리는
        이러한 이전에 포함되지 않습니다.
      </p>
      <p>
        Google 서비스에는 미국의 Google LLC가 관여하며 다른 국가 또는 지역에서의 처리가 수반될 수
        있습니다. Google은{' '}
        <a href="https://business.safety.google/adssubprocessors/" target="_blank" rel="noreferrer">애널리틱스 제공자의 소재지</a>,{' '}
        <a href="https://firebase.google.com/support/privacy#data_storage_and_processing_locations" target="_blank" rel="noreferrer">Firebase의 전 세계 처리 장소</a> 및{' '}
        <a href="https://firebase.google.com/terms/subprocessors" target="_blank" rel="noreferrer">지원 제공자</a>, 그리고{' '}
        <a href="https://workspace.google.com/terms/subprocessors/" target="_blank" rel="noreferrer">Workspace 처리 및 지원 국가</a>에 관한 서비스별 정보를 공개합니다.
        이는 잠재적인 서비스 장소를 설명하는 것으로, 이용자의 데이터가 반드시 열거된 모든 장소에서
        처리되는 것은 아닙니다. 애널리틱스 제공자의 법인 소재지는 고정된 데이터 저장 장소가 아닙니다.
        본 방침에서 설명하는 그 밖의 리소스 및 웹사이트 제공자도 이용자의 국가 밖에서 연결 정보를
        처리할 수 있습니다.
        이용자는 당사에 연락하여 이용자의 정보와 관련된 서비스별 처리 장소 및 보호조치를 문의할 수
        있으며, 가능한 경우 적용되는 보호조치의 사본을 요청할 수 있습니다. 다만 다른 사람의 정보와
        기밀 조건을 보호하기 위해 필요한 부분은 가려질 수 있습니다.
      </p>

      <h3>4.3 보유 기간</h3>
      <ul>
        <li><strong>기기 내 콘텐츠:</strong> 관련 기기 내 데이터를 삭제하거나 앱을 제거할 때까지 저장됩니다. 단, §1.1에서 설명한 별도의 내보내기, 기기 백업, 앱 정리(오프로드)에 관한 사항이 적용됩니다. 캐시된 이미지는 그보다 먼저 삭제될 수 있습니다.</li>
        <li><strong>진단 및 분석:</strong> 보유 기간은 배포된 제공자 설정과, 장애를 조사하거나 관련 기능의 이용을 평가하는 데 필요한 기간에 따라 달라집니다. 법적 의무나 진행 중인 청구로 보관이 필요한 경우를 제외하고, 해당 목적에 더 이상 필요하지 않으면 기록을 삭제하거나 익명화합니다. 공유를 끄면 이후의 해당 공유가 중단되지만, 이전 기록에 대한 삭제 요청이 되지는 않습니다.</li>
        <li><strong>Google 애널리틱스 설정:</strong> 2026년 10월 1일 확인 기준으로 사용자 및 이벤트 데이터 보관 기간은 14개월로 설정되어 있습니다. 사용자 데이터 타이머는 새로운 활동이 있으면 재설정되므로, 활성 사용자 식별자와 연결된 데이터는 더 오래 남을 수 있습니다. 이 설정은 대부분의 표준 집계 보고서나 다른 서비스에 있는 독립된 사본을 제한하지 않습니다. <a href="https://support.google.com/analytics/answer/7667196?hl=en" target="_blank" rel="noreferrer">Google의 관련 설명</a>을 참조하십시오. 공유 설정을 변경하는 것만으로는 이러한 이전 기록이 삭제되지 않습니다.</li>
        <li><strong>구입 기록:</strong> 이용 권한의 제공 및 복원, 환불이나 분쟁 처리에 필요한 기간 동안, 그리고 적용되는 법정 기록 보관 기간 동안 보관합니다. Apple 자체의 결제 기록 보유 기간은 Apple이 결정합니다.</li>
        <li><strong>지원:</strong> 요청을 해결하고 필요한 후속 조치를 하는 동안 보관한 뒤, 더 이상 필요하지 않으면 삭제합니다. 다만 법적 의무나 청구에 필요한 기록은 예외로 합니다.</li>
      </ul>
      <p>
        당사는 모든 제공자 시스템에 대해 단일한 보유 기간을 약속하지 않습니다. 현재 설정을
        문의하거나 이용자와 관련된 기록의 삭제를 요청하려면 당사에 연락하십시오. 제공자 백업
        시스템의 사본은 해당 시스템의 통상적인 삭제 주기가 완료될 때까지 남아 있을 수 있으며,
        법적 보관 예외가 이용자의 요청에 적용되는 경우에는 이를 설명해 드립니다.
      </p>

      <OptionalTransferDetails language="ko" />

      <h2>5. 앱 내 구입(Mapvoy Pro)</h2>
      <p>
        Mapvoy는 구독 상품(“Mapvoy Pro”)을 제공합니다. 구독 거래는 Apple이 처리합니다.
        RevenueCat은 §2.4에서 설명한 거래 내역, 구독 상태, 앱 식별자를 처리합니다.
        당사는 이용자의 Apple 계정, 결제 수단, 청구지 주소를 볼 수 없습니다.
      </p>
      <p>구독을 관리하거나 취소하려면:</p>
      {/* 审校：§5——管理订阅的步骤按韩语 iOS 的官方叫法译为「‘설정’ 앱 → 사용자 이름 → 구독」；Apple 支持链接改为韩国区路径 support.apple.com/ko-kr/HT202039（原为 support.apple.com/HT202039）。「mandatory consumer rights」译「강행적인 소비자 권리」。 */}
      <ol>
        <li>iPhone에서 ‘설정’ 앱을 엽니다</li>
        <li>상단의 사용자 이름을 탭합니다</li>
        <li><strong>구독</strong>을 탭합니다</li>
        <li>Mapvoy를 선택합니다</li>
      </ol>
      <p>
        Apple의 환불 절차가 적용되며, 이는 강행적인 소비자 권리를 제한하지 않습니다.
        자세한 내용은 <a href="https://support.apple.com/ko-kr/HT202039" target="_blank" rel="noreferrer">Apple 구독</a>을 참조하십시오.
      </p>

      <h2>6. 아동의 개인정보 보호</h2>
      {/* 审校：§6——英文以 13 岁为界，并列出各国「自行同意可选分享」的年龄，但未列韩国（개인정보 보호법 第22条之2：未满 14 岁需法定代理人同意）。按任务规则译文照译、不新增韩国条目；这是英文源的问题，若需为韩国补写，应先改英文源再重译。「parental permission」译「보호자 동의」（PIPA 正式用语为「법정대리인의 동의」，请法务定是否统一）。 */}
      <p>
        Mapvoy는 13세 미만 아동을 대상으로 하지 않습니다. 아동이 당사에 개인정보를 제공했다고
        생각되면, 당사가 조사하고 요청을 처리할 수 있도록 연락해 주십시오.
      </p>
      <p>
        현지 규정에 따라 선택적 데이터 공유에 스스로 동의할 수 있는 연령이 더 높게 정해져 있을 수 있습니다.
        지역별 공유 확인이 포함된 버전에서는 사용 분석 또는 충돌 보고서를 켤 때, 이용자가
        거주지의 규정에 따라 스스로 동의할 수 있음을 확인하도록 요청합니다. 확인할 수 없는 경우
        해당 공유를 끈 상태로 두십시오. 기기 내 핵심 기능은 계속 이용할 수 있습니다.
        이 확인은 기기에 고지 버전과 시각만 기록합니다. 생년월일이나 국가를 수집하지 않고,
        분석 서비스로 전송되지 않으며, 검증된 연령 증명이나 보호자 동의가 아닙니다. 이전에 저장된
        공유 설정은 새로운 확인으로 간주되지 않습니다.
      </p>
      <p>
        이러한 선택적 공유에 대해 스스로 동의할 수 있는 연령은 스웨덴·핀란드·포르투갈은 13세,
        오스트리아·이탈리아는 14세, 덴마크·체코는 15세, 독일·네덜란드는 16세입니다. 그 연령 미만이면 선택적 공유를 끈 상태로 두십시오.
        이 기준 연령은 Mapvoy의 기기 내 기능을 이용할 수 있는 연령을 높이지 않습니다. 이용자는 언제든지
        공유를 끌 수 있으며, 이 기준 연령 때문에 동의를 철회하거나 개인정보 관련 권리에 대해 문의하기 위해
        당사에 연락하는 것이 막히지는 않습니다.
      </p>

      <h2>7. 이용자(정보주체)의 권리</h2>
      {/* 审校：§7——权利名称：access 译「열람」、correction「정정」、deletion「삭제」（PIPA 第35、36条用语）；restriction 译「처리 제한(처리정지)」——GDPR 第18条的「限制处理」与 PIPA 第37条「처리정지 요구」范围不完全相同，括号并注两种叫法，请法务定取舍；portability 译「이동(전송) 요구」——GDPR「개인정보 이동권」与 PIPA 第35条之2「전송 요구권」也不完全对等；object 译「반대」。标题加「정보주체」以对应 PIPA 用语。「privacy officer」译「개인정보 보호책임자」（PIPA 第31条用语）。 */}
      <p>
        이용자는 기기에서 기기 내 앱 데이터와 공유 설정을 관리할 수 있습니다. 당사가 처리하거나
        제공자가 당사를 위해 처리하는 정보에 관한 문의나 요청은 아래 주소로 연락하십시오.
        관련 법률에 따라 이용자는 열람, 정정, 삭제, 처리 제한(처리정지) 또는 이동(전송)을 요구하고,
        정당한 이익에 근거한 처리에 반대하며, 이전 처리의 적법성에 영향을 주지 않고 동의를 철회할 수
        있습니다. 이러한 권리에는 법적 제한이 있으며, 해당되는 경우 이를 설명해 드립니다. 당사는
        법적 효력 또는 이와 유사하게 중대한 영향을 미치는 결정을 오로지 자동화된 처리만으로
        내리지 않습니다.
      </p>
      <ul>
        <li><strong>기기 내 데이터:</strong> 저장된 여행은 Mapvoy 안에서 이용할 수 있습니다. 당사는 이용자의 사진 보관함이나 여행 데이터베이스의 원격 사본을 보유하지 않으므로 서버에서 이러한 기기 내 기록을 삭제할 수 없습니다. 아래의 제어 기능을 사용하여 기기에서 관리하십시오.</li>
        <li><strong>삭제:</strong> 기기 내 제어 기능은 ‘설정 → 데이터 관리’를 이용하거나 앱을 제거하십시오. 앱 정리(오프로드)는 데이터를 유지합니다. 어느 방법도 사진, 외부 내보내기/백업, Apple 구독, 구입 기록, 제공자가 이미 받은 진단 정보를 삭제하지 않습니다. 당사에 대한 요청은 지원 서신, 구입 기록, 진단 정보처럼 당사가 실제로 보유하거나 제공자가 당사를 위해 처리하는 기록에만 해당됩니다. 당사는 관련 권리와 보관 의무에 따라 이를 처리하며, 일치하는 기록을 보유하지 않거나 법적 보관 요건이 적용되는 경우 그 사실을 설명해 드립니다. Apple 계정/결제 관련 요청은 Apple에도 할 수 있습니다.</li>
        <li><strong>내보내기:</strong> ‘설정 → 데이터 관리 → 데이터 내보내기’는 선택한 데이터를 JSON, CSV 또는 GPX로 제공합니다. 이 파일은 복원 가능한 완전한 백업이 아니며 원본 사진 파일이나 모든 편집/설정을 포함하지 않습니다. 개인정보 보호 업데이트가 포함된 버전에서는 별도의 ‘백업 및 복원’ 기능이 지원되는 개인 기록을 보존하지만, ‘사진’ 앱의 원본 파일이나 모든 환경설정을 복사하지는 않습니다.</li>
        <li><strong>공유 제어:</strong> ‘설정 → 개인정보 보호 및 보안 → 사용 분석 공유 / 충돌 보고서 공유’. 이를 끄면 해당 공유가 중단되지만, 이전에 받은 보고서는 지워지지 않습니다.</li>
      </ul>
      <p>
        EU/영국 권리 요청에 대해 당사는 부당한 지체 없이, 통상 1개월(역월 기준)
        이내에 응답합니다. 복잡하거나 요청이 여러 건이어서 법률이 연장을 허용하는 경우 최대
        2개월까지 추가로 연장할 수 있으며, 최초 1개월 이내에 그 사유를 설명합니다. 이용자의 신원을
        확인하거나 관련 설치 기록을 식별하기 위해 비례적인 범위의 정보를 요청할 수 있습니다.
        요청만을 위해 사진 보관함이나 전체 위치 기록을 이메일로 보내지 마십시오.
      </p>
      <p>
        캐나다의 열람 및 정정 요청에는 관련 연방 또는 주 법률이 요구하는 기간(통상 30일) 내에
        응답합니다. 퀘벡의 열람 및 정정 요청에는 30일 이내에 서면으로 응답합니다.
        거부하는 경우 그 사유와 이용 가능한 재검토 절차를 설명합니다. 연장은 관련 법률이 허용하고
        당사가 필요한 통지를 한 경우에만 적용됩니다. 영어 또는 프랑스어로 연락할 수 있습니다.
      </p>
      <p>
        퀘벡을 포함하여 개인정보 관련 불만을 제기하려면 아래 주소로 당사 개인정보 보호책임자에게
        이메일을 보내 우려 사항을 설명하십시오. 당사는 적절히 조사하고, 진행 상황을 알려 드리며,
        부당한 지체 없이 결과를 전달합니다. 영국의 개인정보 보호 관련 불만에 대해서는
        30일 이내에 접수를 확인합니다. 특별한 양식이나 유료 서비스는 필요하지 않습니다.
      </p>
      <p>
        이용자는 관할 개인정보 보호 감독기관에 불만을 제기하거나 사법적 구제를 구할 수 있습니다. 영국에서는{' '}
        <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">정보위원회(Information Commissioner&apos;s Office)</a>에,
        아일랜드에서는 <a href="https://www.dataprotection.ie/en/individuals/exercising-your-rights/complaints-handling-investigations-and-enforcement-individuals" target="_blank" rel="noreferrer">데이터보호위원회(Data Protection Commission)</a>에 연락하십시오.
        또한 <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer">CNIL(프랑스)</a>,{' '}
        <a href="https://cnpd.public.lu/en/particuliers/faire-valoir/formulaire-plainte.html" target="_blank" rel="noreferrer">CNPD(룩셈부르크)</a>,{' '}
        <a href="https://idpc.org.mt/for-individuals/" target="_blank" rel="noreferrer">IDPC(몰타)</a>,{' '}
        <a href="https://www.edoeb.admin.ch/en" target="_blank" rel="noreferrer">FDPIC(스위스)</a> 또는 관할 캐나다 연방 또는 주 당국에 연락할 수도 있습니다.
        당사에 먼저 연락하기 위해 이러한 권리를 포기할 필요는 없습니다.
      </p>
      <p>
        문의: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <p>
        뉴질랜드 Privacy Act에 따른 열람 또는 정정 요청에 대해서는 합리적으로 가능한 한 빨리,
        그리고 20영업일 이내에 결정을 내리고 이를 통지합니다. 다만 적법한 연장이 적용되는 경우는
        예외입니다. 이 기간을 연장하는 경우 해당 20영업일 이내에 이를 통지하고, 사유와 새로운 기한을
        설명하며,{' '}
        <a href="https://www.privacy.org.nz/your-rights/making-a-complaint/" target="_blank" rel="noreferrer">뉴질랜드 개인정보 보호 커미셔너(New Zealand Privacy Commissioner)</a>에게 불만을 제기하는 방법을 안내합니다.
      </p>
      <h2>8. 데이터 보안</h2>
      <ul>
        <li>사진, 위치, 여정 데이터는 이용자의 기기에 저장되며 iOS 샌드박스 격리로 보호됩니다.</li>
        <li>Mapvoy가 발생시키는 모든 네트워크 트래픽은 HTTPS/TLS를 사용합니다.</li>
        <li>당사는 기기 밖 공유를 위에서 설명한 목적으로 제한합니다. 위험이 전혀 없는 저장 또는 전송 방법은 없습니다. 기기, 백업, 내보낸 위치 기록을 안전하게 보관하고, 공유하기 전에 대상을 확인하십시오.</li>
      </ul>

      <h2>9. 본 방침의 변경</h2>
      <p>
        당사는 본 개인정보 처리방침을 업데이트할 수 있습니다. 상단의 “최종 업데이트” 날짜가 가장 최근의 변경을 반영합니다.
        중요한 변경 사항은 앱 내 공지로 알려 드립니다.
      </p>

      <h2>10. 연락처</h2>
      <p>
        당사의 개인정보 보호책임자는 싱가포르를 포함한 여러 지역에서 접수되는 개인정보 보호 관련
        문의와 요청을 담당합니다. <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>로 연락할 수 있습니다.
      </p>

      {/* 审校：§10——「Controller」译为「개인정보처리자(컨트롤러)」：개인정보 보호법 用语为「개인정보처리자」，GDPR 韩文通行译法为「컨트롤러」，两者并注；请法务定是否只留一种。公司注册信息中的机构名保留英文并加韩文说明，「President and Chief Executive Officer」译「사장 겸 최고경영자」并保留英文。 */}
      <p>
        <strong>이메일:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>개인정보처리자(컨트롤러):</strong> Vertex Horizon Inc.<br />
        <strong>우편 주소:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>업무용 전화:</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        2026년 2월 17일 미국 델라웨어주에서 설립되었습니다. 등록 기관:
        Delaware Secretary of State, Division of Corporations(델라웨어주 국무장관실 법인국). 델라웨어 파일 번호: 10514361.
        대표자: Guikai Huang, 사장 겸 최고경영자(President and Chief Executive Officer).
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/terms/ko')} navigate={navigate}>이용약관</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>지원</NavLink>
        </span>
      </div>
    </article>
  )
}
