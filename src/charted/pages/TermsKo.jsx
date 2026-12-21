import { RegionalLinks } from './RegionalInfo.jsx'
import { productPath } from '../config.js'
import { NavLink } from '../ChartedApp.jsx'
import { SUPPORT_EMAIL } from '../config.js'
import { LegalDraftNotice, LegalLanguageLinks } from './LegalTranslation.jsx'

/**
 * 待法务审校，未生效：韩语机翻稿，源为英文 Privacy.jsx / Terms.jsx（company-homepage b1cdbd0，2026-11-02 版）。
 *
 * 发布条件：韩国法务审校通过、删除本页的 LegalDraftNotice、routeMetadata.js 里 termsKo 的 draft 改为 false，
 * 三者都完成后才算发布。英文 Terms.jsx 是事实与义务的权威来源；本页只是它的译本，不增删、不改写法律实质，
 * 也不按韩国法「本地化」内容（不新增 전자상거래법 等韩国专属条款，也不删除德奥撤回权、法国保证等针对其他国家的段落）。
 *
 * 用语：합니다체；App 菜单名取自 App 韩语界面（Localization *.xcstrings 的 ko 值），查不到的保留英文原名并加审校注释。
 * 正文里的「审校：」JSX 注释为法务审校项。
 */
export default function TermsKo({ navigate }) {
  return (
    <article className="c-doc" lang="ko">
      <header>
        <h1>이용약관</h1>
        <div className="c-doc-meta">
          <span><strong>최종 업데이트:</strong> 2026년 11월 2일</span>
          <span><strong>시행일:</strong> 2026년 10월 1일</span>
        </div>
      </header>
      <LegalDraftNotice englishPath="/terms">기계 번역 초안으로, 법무 검토 전이며 아직 효력이 없습니다. 현재는 영문판이 적용됩니다.</LegalDraftNotice>
      <RegionalLinks navigate={navigate} />
      <p><strong>앱 이름:</strong> Mapvoy. 제공자는 Vertex Horizon Inc.입니다.</p>

      <LegalLanguageLinks group="terms" current="termsKo" navigate={navigate} />
      {/* 审校：标题与首段——页面标题按要求用「이용약관」（英文 Terms of Use），但正文自称「보충 고지」（supplementary notice），不是独立的软件许可或 Custom EULA；韩国读者可能把「이용약관」理解为 약관규제법 意义上的完整约款。请法务确认标题与正文自我定性是否需要协调。「Standard EULA」译「표준 EULA」并保留英文；「rights or remedies」译「권리나 구제수단」。 */}
      <p>
        Mapvoy는 <strong>Vertex Horizon Inc.</strong>가 제공합니다. 본 약관은 당사 앱과
        그 구입 및 지원 방식을 설명합니다. 앱에 대한 이용자의 라이선스는 Apple의{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noreferrer">표준 EULA(Standard EULA)</a>가 규율합니다.
        이 페이지는 보충 고지이며, 별도의 소프트웨어 라이선스나 Custom EULA가 아닙니다.
        본 약관의 어떠한 내용도 관련 법률상 당사가 배제할 수 없는 권리나 구제수단을 제거하지 않습니다.
      </p>
      <p>
        <strong>버전 안내:</strong> 기능과 개인정보 보호 제어는 설치된 버전에 따라 다를 수 있습니다.
        설치된 앱 버전에 관한 정보와 개인정보 처리방침을 참조하십시오. 본 약관을 게시해도
        이전에 설치된 앱의 동작이 바뀌거나 기존 구입이 소급하여 변경되지 않습니다.
      </p>

      {/* 审校：语言版本段——英文原文写明本告知与隐私政策「提供英文和法文版本」并可在购买前查看法文版。按任务规则照译，未改成「另有韩语版本」。韩语页发布时这段是否需要改写（例如说明韩语译本的地位、与英文版冲突时以何者为准），属法务审校项。 */}
      <p>
        본 고지와 개인정보 처리방침의 영어판과 프랑스어판은 추가 요금 없이
        제공됩니다. 구입 전에 프랑스어판을 검토할 수 있습니다. 구입 시 App Store가
        금액, 청구 주기, 오퍼 및 Apple 거래 조건을 제시합니다.
        영어를 선택한다고 해서 강행적인 언어 관련 권리를 포기하는 것은 아닙니다.
      </p>

      <h2>1. 이용 자격 및 책임 있는 이용</h2>
      {/* 审校：§1——「parent or guardian」译「부모 또는 보호자」；韩国民法上的正式用语为「법정대리인」（미성년자의 법률행위 동의），译文未替换以免改变原文所指范围，请法务定是否统一为「법정대리인」。英文以 13 岁为界，未涉及韩国的 14 岁同意年龄与 19 岁成年年龄，照译未补。 */}
      <p>
        Mapvoy는 13세 이상을 대상으로 합니다. 거주지에서 계약을 체결하거나 구입하는 데 필요한
        연령 미만인 경우, 부모 또는 보호자의 허락과 도움을 받으십시오.
        이 연령 안내는 연령 확인이나 보호자 동의 서비스가 아닙니다. Mapvoy는 아동용 서비스로
        설계되지 않았습니다. 부모 또는 보호자는 개인정보 처리방침에 설명된 대로 아동의 정보에
        관해 당사에 연락할 수 있습니다.
      </p>
      <p>
        콘텐츠를 가져오거나 내보내거나 공유할 때 Mapvoy를 적법하게 이용하고 타인의 권리를
        존중하십시오. 소프트웨어 라이선스의 이용 및 제한 사항은 관련 법률과 포함된 제3자 구성요소의
        라이선스에 따르는 범위에서 표준 EULA에 규정되어 있습니다.
      </p>

      <h2>2. 이용자의 콘텐츠와 앱의 한계</h2>
      <p>
        이용자는 사진 및 기타 콘텐츠에 대해 가진 권리를 그대로 보유합니다. 이용자가 Mapvoy를
        사용한다는 이유만으로 당사가 이용자의 기기 내 콘텐츠에 대한 소유권을 취득하지는 않습니다.
        Mapvoy는 여행 기록을 정리하기 위해 사진의 날짜와 위치를 읽고, 이미지를 표시하며, 기기에서
        이미지를 분석합니다. Apple ‘사진’ 앱의 원본을 수정하거나 사진 보관함 또는 기기 내 여행
        데이터베이스를 당사 서버나 클라우드 AI 서비스에 업로드하지 않습니다. 필요한 경우 Apple ‘사진’
        앱이 iCloud 이미지를 다운로드할 수 있습니다.
        네트워크 서비스는 설치된 버전의 선택권과 한계를 포함하여 당사의{' '}
        <NavLink to={productPath('/privacy/ko')} navigate={navigate}>개인정보 처리방침</NavLink>에
        설명된 대로 구입, 요청한 지도와 주소, 앱 구성, 기술 정보 공유를 지원합니다. 이용자가 시작하는
        내보내기와 공유는 이용자가 제어합니다. 당사가 실제로 보유하거나 제공자가 당사를 위해
        처리하는 기록에 관한 요청은 개인정보 처리방침에 설명된 대로 처리됩니다.
      </p>
      <p>
        기록, 감지된 장소, 직선거리 추정치, 지도 경계, 생성된 텍스트는 불완전하거나 부정확할 수
        있습니다. 이는 측정된 경로, 특정 장소 진입, 정치적 또는 법적 경계의 증거가 아닙니다.
        생성된 콘텐츠는 공유하기 전에 검토하십시오. Mapvoy는 내비게이션, 긴급 대응, 국경 통과,
        법적 관할 판단을 위한 것이 아닙니다.
      </p>
      <p>
        여정 생성 텍스트에는 iOS 26 이상과, 지원되는 기기·언어·지역 및 준비된 모델을 포함하여
        기기에서 사용 가능한 Apple Intelligence가 필요합니다. 사용할 수 없는 경우
        Mapvoy는 기기 내 템플릿 요약을 사용합니다. Pro를 구입해도 Apple Intelligence가 활성화되지는 않습니다.
      </p>
      <p>
        ‘데이터 내보내기’는 선택한 기록을 JSON, CSV 또는 GPX로 생성합니다. 원본 사진이나 모든
        편집/설정을 포함하지 않으며, Mapvoy를 복원하기 위해 가져올 수 없습니다. 설치된 버전에서 제공되는 경우, 별도의
        ‘백업 및 복원’ 기능은 목록에 있는 개인 기록을 암호화되지 않은 JSON 파일로 보존하며,
        복원하려면 Mapvoy 보관함이 비어 있어야 합니다. 이 기능은 원본 사진, 모든 환경설정,
        구입 항목을 복구하지 않습니다. 내보낸 파일은 신뢰할 수 있는 위치에 보관하십시오. 기기 내
        기록이나 앱을 제거해도 다른 곳에 저장한 내보내기나 백업, Apple ‘사진’ 앱의 원본, 구입 기록,
        제공자가 이미 받은 보고서는 제거되지 않습니다.
      </p>

      <h2>3. Mapvoy Pro 구입</h2>
      {/* 审校：§3——「offer」（introductory / gift offer）统一译「오퍼」，沿用 Apple 韩语开发者与 App Store 用语（구독 오퍼、오퍼 코드）；「free introductory trial」译「무료 체험」。韩国 전자상거래법 与 公平交易委员会订阅指引对免费体验转付费的告知另有要求，英文未涉及，照译未补。 */}
      <p>
        월간 및 연간 플랜은 자동 갱신 구독입니다. 버전 1.1.1은 App Store가 반환한 가격을
        이용자의 스토어프런트 통화로 표시하며, 가격 정보를 사용할 수 없을 때 고정된
        미국 달러 가격으로 대체하지 않습니다. Apple의 구입 확인 화면에 적용되는 금액, 청구 주기,
        오퍼가 표시됩니다. 연간 금액을 12로 나눈 값은 비교용일 뿐이며, 연간 구독은
        1년 단위로 청구됩니다.
      </p>
      <p>
        현재 카탈로그 가격과 절약 비교는 기존 구독자의 실제 갱신 조건과 다를 수 있습니다.
        다음 청구 금액은 Apple 구독 설정에서 확인하십시오. 가격 변경은 이용자의 구독과
        스토어프런트에 대한 Apple의 고지 및 동의 요건을 따릅니다.
      </p>
      <p>
        무료 체험은 StoreKit이 표시된 오퍼에 대해 이용자를 대상자로 판단한 경우에만
        제공됩니다. 모든 신규 이용자에게 체험이 약속되는 것은 아닙니다. Apple의 확인 화면과
        취소 기한을 확인하십시오. Apple은 갱신을 원하지 않는 경우 체험 종료 최소 24시간 전에
        취소할 것을 권장합니다. 오퍼 기간이 끝나면 취소하지 않는 한 Apple이 표시하는 조건으로
        구독이 갱신됩니다. 국가별 취소 규정과 강행적 권리는 계속
        적용됩니다.
      </p>
      <p>
        평생 이용권은 공개적인 직접 구입 플랜으로 제공되지 않습니다. 유효한 선물 오퍼 코드는
        제공되는 경우 평생 또는 기타 Pro 이용 권한을 부여할 수 있으며, 오퍼, 요금 발생 여부, 이용 기간은
        코드 사용 확인 화면에 따라 정해집니다. 평생 멤버십 자체는 갱신되지 않습니다.
        이를 사용해도 별도로 이용 중인 월간 또는 연간 구독은 취소되지 않습니다.
      </p>

      <h2>4. 관리, 취소, 복원 또는 환불 요청</h2>
      {/* 审校：§4——App 内路径中「Your Mapvoy Pro」「Manage or Cancel Subscription」在当前 App 韩语界面词库中查不到（现行界面为「Mapvoy Pro」「구독 관리」，且原文针对的是 1.1.1 版界面），按规则保留英文原名并加引号；「Settings → Profile」取韩语界面「설정 → 프로필」。iOS 系统路径按韩语 iOS 官方叫法译「iPhone 설정 → 사용자 이름 → 구독」。Apple 支持链接改为韩国区路径 support.apple.com/ko-kr/118428、ko-kr/118223。「statutory withdrawal」译「법정 청약철회」，对应韩国 전자상거래법 的「청약철회」用语；「cancellation」译「해지」。 */}
      <p>
        버전 1.1.1에서는 ‘설정 → 프로필 → “Your Mapvoy Pro” → “Manage or Cancel Subscription”’을 열면
        Apple의 관리 화면이 바로 열립니다. 또한 ‘iPhone 설정 → 사용자
        이름 → 구독 → Mapvoy’를 열고 Apple의 취소 안내를 따를 수도 있습니다. 구입에 사용한
        Apple 계정을 사용하십시오. 이용 종료 시점은 Apple이 표시하며 오퍼와 지역에 따라
        다를 수 있습니다. Mapvoy를 제거하거나 정리(오프로드)하거나, 기기 내 데이터를 삭제하거나,
        선물을 사용해도 기존 구독은 취소되지 않습니다. Apple의{' '}
        <a href="https://support.apple.com/ko-kr/118428" target="_blank" rel="noreferrer">취소 안내</a>를 참조하십시오.
      </p>
      <p>
        앱의 ‘구입 항목 복원’을 사용하여 Apple 구입과 연결된 이용 가능한 이용 권한을 복구하십시오.
        구입 항목을 복원해도 기기 내 여행 데이터베이스나 외부 백업 파일은 복원되지
        않습니다.
      </p>
      <p>
        Apple이 청구한 구입의 환불은{' '}
        <a href="https://reportaproblem.apple.com" target="_blank" rel="noreferrer">reportaproblem.apple.com</a>에서 요청하십시오.
        Apple의 환불 절차는 이용자가 가질 수 있는 법정 청약철회, 해지, 환불 또는 기타 구제수단을
        대체하거나 제한하지 않습니다. 앱이나 소비자 권리 관련 요청에 도움이 필요하면 당사에
        연락하십시오. 당사는 모든 요청이 환불 대상이 된다고 보장하지 않습니다. Apple의{' '}
        <a href="https://support.apple.com/ko-kr/118223" target="_blank" rel="noreferrer">환불 정보</a>를 참조하십시오.
      </p>

      {/* 审校：§4 德国与奥地利段——「statutory withdrawal」在此译「법정 철회권」（德奥法上的 Widerrufsrecht），与上一段韩国语境的「청약철회」区分，以免读者误以为该段适用于韩国；「immediate digital delivery」导致权利丧失译「즉시 디지털 제공에 따른 권리 상실」。Apple 德国 / 奥地利条款链接按规则不变。 */}
      <p>
        <strong>독일 및 오스트리아 — 법정 철회권:</strong> Apple이 청구한 구입의 경우,
        Apple의 현행 약관은 Apple 계정 구입 내역에서 거래를 철회하는 옵션을
        설명합니다. 철회권이 적용되는 경우 주문을 선택하고 해당 옵션을 선택한 뒤 확인 단계를
        따르십시오. Apple은 이메일로 수신 확인을 보낸다고 밝히고 있습니다.
        이는 구독 갱신 취소와는 별개입니다. 즉시 디지털 제공에 따른 유효한 권리 상실을 포함하여,
        적용되는 기한과 조건은 Apple의{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/de/terms.html" target="_blank" rel="noreferrer">독일 약관</a>{' '}
        및{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/at/terms.html" target="_blank" rel="noreferrer">오스트리아 약관</a>에 설명되어 있습니다.
        앱 지원이나 강행적 권리에 관한 문의는 당사에 연락하십시오.
      </p>

      <h2>5. 강행적 권리 및 변경</h2>
      {/* 审校：§5——「guarantees」译「보증」（含法国法上的 garantie légale de conformité）；「exclusive California forum」译「캘리포니아 전속 관할」；「blanket warranty exclusion or liability cap」译「포괄적 보증 배제나 책임 한도」。英文未提及韩国 약관규제법 / 소비자기본법 下的权利与纠纷调解程序（분쟁조정），照译未补；「statutory dispute process」译「법정 분쟁 해결 절차」。 */}
      <p>
        강행적인 소비자 보호, 보증 및 구제수단이 적용됩니다. 여기에는 해당되는 경우 관련 EU/영국 법률과
        호주 및 뉴질랜드 소비자법에 따른 권리, 그리고 그 밖의 지역에서 적법하게 배제할 수 없는
        권리가 포함됩니다. 본 약관의 어떠한 내용도 캘리포니아 전속 관할을
        강제하거나, 이러한 권리를 포기하게 하거나, 관할 현지 법원 또는 법정 분쟁 해결
        절차를 이용할 권리를 제거하지 않습니다.
      </p>
      <p>
        당사는 앱을 유지하기 위해 노력하지만, 생성된 텍스트, 제3자 지도 데이터 또는 모든 기능이
        항상 이용 가능하거나 오류가 없을 것이라고 약속할 수는 없습니다. 적용되는 보증과 의무는
        여전히 적용됩니다. 표준 EULA의 소프트웨어 라이선스 조항은 그 조건과 강행적인 현지 법률의
        적용을 받으며, 본 보충 고지는 추가적인 포괄적 보증 배제나 책임 한도를 만들지
        않습니다.
      </p>
      <p>
        약관이나 유료 기능이 중대하게 변경되는 경우, 당사는 적절히 고지하고 필요한 경우 동의를
        받습니다. 게시 날짜만으로 기존 구입 조건이 변경되거나 추가적인 개인정보 처리에 대한
        동의가 성립하지는 않습니다.
      </p>
      <p>
        프랑스 소비자법이 적용되는 월간 및 연간 Pro 구독에 대해서는 프랑스어 약관인{' '}
        <NavLink to={productPath('/terms/fr')} navigate={navigate} hrefLang="fr" lang="fr">conditions en français</NavLink>의
        5.1절에 있는 법정 보증 고지를 참조하십시오.
        이 고지는 선물 코드로 부여된 이용 기간을 단축하지 않습니다. 앱 관련 보증 요청은 아래 연락처로
        Vertex Horizon Inc.에 할 수 있으며, Apple이 청구한 구입 및 환불 절차는 4절에 설명된 대로
        계속 이용할 수 있습니다.
      </p>

      <h2>6. 연락처 및 제3자 고지</h2>
      <p><strong>Vertex Horizon Inc.</strong></p>
      <p>
        <strong>이메일:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br />
        <strong>우편 주소:</strong> 3405 Montgomery Dr Apt 255, Santa Clara, CA 95054-3080, United States<br />
        <strong>업무용 전화:</strong> <a href="tel:+16088951157">+1 608-895-1157</a>
      </p>
      <p>
        2026년 2월 17일 미국 델라웨어주에서 설립되었습니다. 등록 기관:
        Delaware Secretary of State, Division of Corporations(델라웨어주 국무장관실 법인국). 델라웨어 파일 번호: 10514361.
        대표자: Guikai Huang, 사장 겸 최고경영자(President and Chief Executive Officer).
      </p>
      <p>
        포함된 구성요소 및 리소스의 라이선스와 저작자 표시는 앱의 ‘설정 → 정보 → 타사 고지 사항’을
        참조하십시오. 해당 리소스를 사용한다고 해서 그 제작자가 이를 지지하거나 추천한다는 의미는
        아닙니다.
      </p>

      <div className="c-doc-footer">
        <span>© {new Date().getFullYear()} Vertex Horizon Inc.</span>
        <span>
          <NavLink to={productPath('/privacy/ko')} navigate={navigate}>개인정보 처리방침</NavLink>
          {' · '}
          <NavLink to={productPath('/support')} navigate={navigate}>지원</NavLink>
        </span>
      </div>
    </article>
  )
}
