import { careers, portfolioProfile } from "./profile.js"
import { projectSummariesById } from "./projectSummaries.js"
import { warrantPerformanceSummary } from "./warrantEvidence.js"

// 공개용 경력기술서의 원문. 기간과 성능 조건은 기존 포트폴리오 데이터를 참조한다.
export const careerStatement = {
    profile: portfolioProfile,
    career: careers.find((career) => career.id === "beintech"),
    role: "Java / Spring 백엔드 개발자",
    introduction:
        "기관 연계 API와 배치의 분석부터 구현, 테스트까지 맡아 온 Java / Spring 백엔드 개발자입니다. 이중화 환경의 동시 실행과 외부 호출의 트랜잭션을 다뤘고, 폐쇄망 시스템에서는 로그와 DB 데이터를 대조해 장애를 분석하고 복구했습니다.",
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
                    text: "별정통신사 연계의 규약 분석과 DB 및 코드 설계를 맡고, 요청 발송과 실패 건 재처리, 테스트를 단독 수행했습니다. 회신 배치는 SFTP 수신과 DB 갱신 규칙을 설계하고 담당 개발자의 구현을 이끌었습니다.",
                },
                {
                    title: "이중화 서버의 작업 선점과 트랜잭션 분리",
                    text: "이중화 서버에서 같은 작업을 동시에 처리하지 않도록 Oracle의 FOR UPDATE SKIP LOCKED로 작업을 선점하고 처리 상태를 저장했습니다. 외부 API는 트랜잭션 밖에서 호출하고 결과는 별도 트랜잭션에 반영했습니다. 중단된 작업은 일정 시간 후 재처리하도록 구성했습니다.",
                    verification: `성능 검증: ${warrantPerformanceSummary}`,
                },
                {
                    title: "처리 순서 역전과 부분 실패 대응",
                    text: "요청 상태 저장 전에 PDF 완료 응답이 도착하면 재조회하도록 처리했습니다. 여러 대상의 처리 중 오류가 나더라도 이미 확인한 비가입자 결과는 보존해 불필요한 재처리를 막았습니다.",
                },
                {
                    title: "팀 개발환경 구성과 기술 공유",
                    text: "팀의 로컬 실행과 빌드 환경을 정리하고 Git 사용법과 코드 컨벤션을 교육했습니다.",
                },
            ],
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
                    text: "통합 모니터링이 없는 폐쇄망에서 실행 이력, 서버 로그와 DB 데이터를 대조해 실패 단계를 식별하고, 해당 기관 배치의 재처리와 업무 데이터 반영까지 확인했습니다.",
                },
                {
                    title: "보안 점검 대응과 파일 업로드 개선",
                    text: "공통 요청에 CSRF 토큰 검증을 적용했습니다. 대용량 파일은 권한과 파일 정보를 검증한 뒤 Presigned URL로 저장소에 직접 업로드하도록 구현했습니다.",
                },
            ],
        },
    ],
    personalIntroduction:
        "실무에서 다룬 동시성과 외부 연계 문제를 결제, 예약과 팀 업무 서비스에 적용한 개인 프로젝트입니다.",
    personalProjects: [
        {
            ...projectSummariesById.happygallery,
            context: "공방 상품 판매와 클래스 예약 / 백엔드, 프런트엔드 및 배포 구성",
            items: [
                {
                    title: "결제와 환불의 중복 처리 방지",
                    text: "결제사 응답 유실 시 결제는 주문 ID로, 환불은 멱등 키로 기존 결과를 조회하도록 구현했습니다. 외부 호출과 DB 트랜잭션을 분리하고, 업무 상태와 알림 Outbox를 함께 저장해 미전송 알림을 재처리하도록 구성했습니다.",
                },
                {
                    title: "동시 예약과 재고 정합성",
                    text: "예약 슬롯과 상품 재고에 비관적 잠금을 적용하고 잠금 순서를 고정했습니다. 스마트스토어 주문은 이미 반영한 수량과 새 수량의 차이만 반영해 변경 주문을 다시 받아도 재고를 중복 차감하지 않도록 구현했습니다.",
                },
                {
                    title: "요청 추적과 모니터링",
                    text: "요청 ID를 구조화 로그에 기록하고 비동기 작업에도 전달하도록 구현했습니다. 애플리케이션과 배치 지표 수집 및 오류 추적을 구성했습니다.",
                },
            ],
            verification:
                "검증 범위: 모의 결제사 통합 테스트와 동시 예약 및 재고 검증 기록이 있습니다. 요청 추적과 모니터링은 코드 및 ADR 기준입니다. 실제 Toss, NHN, 네이버 계정 연동과 운영 환경의 효과는 확인하지 않았습니다.",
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
                    text: "계정별 팀 접근 권한과 자료 소유권을 확인해 ID만 바꿔 다른 사용자의 자료를 조회하는 IDOR에 대응했습니다.",
                },
            ],
            verification:
                "검증 범위: Core와 보고서, 캘린더, 통화 기능의 로컬 연동을 확인했습니다. 배포 환경의 전체 서비스 연동은 확인하지 않았습니다.",
        },
    ],
}
