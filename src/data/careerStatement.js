import { careers, portfolioProfile } from "./profile.js"
import { projectSummariesById } from "./projectSummaries.js"
import { warrantPerformanceSummary } from "./warrantEvidence.js"

// 공개용 경력기술서의 원문. 기간과 성능 조건은 기존 포트폴리오 데이터를 참조한다.
export const careerStatement = {
    profile: portfolioProfile,
    career: careers.find((career) => career.id === "beintech"),
    role: "Java / Spring 백엔드 개발자",
    introduction:
        "공공 SI에서 기관 연계 API와 배치 개발, 폐쇄망 시스템의 장애 분석과 복구를 담당했습니다. 이중화 서버의 작업 선점과 트랜잭션 분리로 동시 실행과 커넥션 점유 문제를 다뤘습니다. 개인 프로젝트에서는 결제와 환불의 정합성, 관측성, 배포 자동화를 구현하며 실무에서 마주한 문제를 다른 환경에서도 검토하고 있습니다.",
    careerProjects: [
        {
            ...projectSummariesById.warrant,
            context: "LG CNS 컨소시엄 / 해양경찰 KICS 업무 개선 및 통신사 연계",
            items: [
                {
                    title: "업무 분석부터 연계 개발까지 전담",
                    text: "통신사실확인자료의 기존 시스템 분석, 설계 산출물 작성, 업무 화면, REST API와 Spring Batch를 담당했습니다. 통신 3사별 규약에 맞춰 요청 XML 생성, 회신 파싱, 첨부파일 처리와 업무 DB 반영을 구현했습니다.",
                },
                {
                    title: "별정통신사 연계 설계와 구현 조율",
                    text: "규약 분석부터 DB 및 코드 설계, 요청 발송과 실패 건 재처리, 테스트까지 단독 수행했습니다. 회신 배치는 SFTP 수신과 DB 갱신 규칙을 설계해 담당 개발자에게 전달하고 구현을 이끌었습니다.",
                },
                {
                    title: "이중화 서버의 작업 선점과 트랜잭션 분리",
                    text: "프로세스 내부 잠금의 한계를 보완하기 위해 Oracle의 FOR UPDATE SKIP LOCKED로 Outbox 작업을 선점하고 처리 중 상태를 저장했습니다. 외부 API는 트랜잭션 밖에서 호출하고 결과를 별도 트랜잭션에 반영했습니다. 서버 중단으로 남은 작업은 설정한 시간이 지나면 재처리하도록 구성했습니다.",
                },
                {
                    title: "처리 순서 역전과 부분 실패 대응",
                    text: "PDF 완료 응답이 요청 상태 저장보다 먼저 도착하는 경우 Spring Retry로 재조회했습니다. 여러 대상을 묶어 처리할 때는 이미 확인한 비가입자 결과를 보존해 후속 오류로 인한 불필요한 재처리를 막았습니다.",
                },
                {
                    title: "팀 개발환경 구성과 기술 공유",
                    text: "Eclipse와 IntelliJ의 로컬 실행 및 빌드 환경, Nexus 의존성 설정을 정리하고 Git 사용법과 코드 컨벤션을 교육했습니다. 담당자 간 처리 기준을 맞추고 개발환경 문제 해결을 지원했습니다.",
                },
            ],
            verification: `성능 검증: ${warrantPerformanceSummary}`,
        },
        {
            ...projectSummariesById.defense,
            context: "국방부 산하 4개 기관 연계 / 군교정 업무 개발 및 운영 대응",
            items: [
                {
                    title: "기관별 수용자 자료 연계",
                    text: "군교정 업무 화면과 군사법원, 군검찰, 군사경찰의 수용자 자료 반영 배치를 개발했습니다. 기관별 인적정보와 영장정보의 필수값 및 형식을 검증하고 군교정 DB에 반영했습니다.",
                },
                {
                    title: "폐쇄망의 배치 및 배포 장애 복구",
                    text: "통합 모니터링이 없는 환경에서 Jenkins 실행 이력, JEUS 로그와 Tibero 데이터를 대조해 실패 단계를 찾았습니다. 필요한 기관의 배치를 재실행하고 업무 데이터 반영까지 확인했습니다.",
                },
                {
                    title: "보안 점검 대응과 파일 업로드 개선",
                    text: "WebSquare 공통 요청에 CSRF 토큰 검증을 적용해 토큰 누락과 불일치 요청을 차단했습니다. 업로드 권한과 파일 정보를 검증한 뒤 Presigned URL을 발급해 대용량 파일이 업무 서버를 거치지 않고 저장소로 직접 전송되도록 구현했습니다.",
                },
            ],
        },
    ],
    personalIntroduction:
        "실무의 동시성, 외부 연계와 장애 복구 경험을 바탕으로 직접 설계하고 구현한 프로젝트입니다. 아래 내용은 구현 및 로컬 검증 범위이며 실제 고객 트래픽에서 측정한 운영 성과와 구분합니다.",
    personalProjects: [
        {
            ...projectSummariesById.happygallery,
            context: "공방 상품 판매와 클래스 예약 / 백엔드, 프런트엔드 및 배포 구성",
            items: [
                {
                    title: "결제와 환불의 중복 처리 방지",
                    text: "외부 결제 호출과 DB 트랜잭션을 분리하고, 응답 유실 시 결제는 주문 ID로, 환불은 멱등 키로 기존 결과를 조회하도록 구현했습니다. 업무 상태와 알림 Outbox를 함께 저장해 서버 중단 후에도 미전송 작업을 재처리하도록 구성했습니다.",
                },
                {
                    title: "동시 예약과 재고 정합성",
                    text: "예약 슬롯과 상품 재고에 비관적 잠금을 적용하고 잠금 순서를 고정했습니다. 스마트스토어 주문은 이미 반영한 수량과 새 수량의 차이만 반영해 변경 주문을 다시 받아도 재고를 중복 차감하지 않도록 구현했습니다.",
                },
                {
                    title: "요청 추적과 모니터링",
                    text: "Micrometer, Prometheus와 Grafana로 애플리케이션 및 배치 지표를 수집하고 Sentry 오류 추적을 구성했습니다. Request ID를 구조화 로그에 기록하고 TaskDecorator로 MDC와 Sentry 컨텍스트를 비동기 실행기에 전달했습니다.",
                },
                {
                    title: "외부 장애와 과도한 요청에 대한 보호",
                    text: "요청, 트랜잭션, DB 쿼리, 커넥션 획득과 외부 HTTP 연결 및 응답 대기의 타임아웃을 구분했습니다. Resilience4j 서킷브레이커로 실패가 누적된 결제 호출을 차단하고 Redis 기반 처리율 제한을 적용했습니다. 환불, 알림과 배송조회 재시도에는 지수 백오프와 지터를 적용했습니다.",
                },
                {
                    title: "배포 자동화와 종료 처리",
                    text: "GitHub Actions의 검사와 Gradle 캐시를 활용하고 k3s 배포 전 백업, 롤링 교체와 공개 경로 확인을 자동화했습니다. Graceful Shutdown과 실행기 종료 대기로 진행 중인 요청 및 비동기 작업의 정상 종료를 고려했습니다.",
                },
                {
                    title: "변경 영향을 제한하는 구조와 스키마 전환",
                    text: "업무 로직과 HTTP, DB 및 외부 연동 코드를 포트와 어댑터로 분리하고 Gradle과 ArchUnit으로 의존 방향을 검사했습니다. 소셜 계정 분리 과정에서는 Flyway로 새 테이블에 데이터를 이전하고 기존 컬럼을 임시 유지한 뒤 제거하는 확장-축소 전환을 적용했습니다.",
                },
            ],
            verification:
                "검증 범위: 모의 결제사 통합 테스트와 동시 예약 및 재고 검증 기록이 있습니다. 관측성과 스키마 전환은 코드 및 ADR 기준입니다. 실제 Toss, NHN, 네이버 계정 연동과 운영 환경의 성능 개선 효과는 미검증입니다.",
        },
        {
            ...projectSummariesById.baton,
            context: "팀 업무 및 인수인계 서비스 / Core와 마이크로서비스 설계 및 구현",
            items: [
                {
                    title: "기능 분리와 재전송 중복 방지",
                    text: "조직과 인수인계 업무는 Core에 두고 링크 발급, URL 점검과 이벤트 전달 등의 기능을 마이크로서비스로 분리했습니다. 같은 멱등 키의 링크 생성과 같은 이벤트 ID의 재수신이 중복 작업으로 이어지지 않도록 구현했습니다.",
                },
                {
                    title: "문서와 자료의 접근 권한 검사",
                    text: "계정별 팀 접근 권한과 자료 소유권을 확인해 ID만 바꿔 다른 사용자의 자료를 조회하는 IDOR에 대응했습니다. URL 점검에서는 점검 서버의 연결 장애와 대상 URL의 장애를 구분했습니다.",
                },
            ],
            verification:
                "검증 범위: Core와 보고서, 캘린더, 통화 기능의 로컬 연동을 확인했습니다. 배포 환경의 전체 서비스 연동은 미검증입니다.",
        },
    ],
}
