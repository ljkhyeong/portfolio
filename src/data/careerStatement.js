import { careers, portfolioProfile } from "./profile.js"
import { projectSummariesById } from "./projectSummaries.js"
import { warrantPerformanceSummary, warrantTelecom } from "./warrantEvidence.js"

// 공개용 경력기술서의 원문. 기간과 성능 조건은 기존 포트폴리오 데이터를 참조한다.
export const careerStatement = {
    profile: portfolioProfile,
    career: careers.find((career) => career.id === "beintech"),
    role: "Java / Spring 백엔드 개발자",
    introduction:
        "해양경찰 KICS의 통신사실확인자료 업무 개선을 전담하고 별정통신사 연계를 단독으로 분석·설계했습니다. 공공 SI와 개인 프로젝트에서 업무 화면과 백엔드 API를 개발했고, HappyGallery에서는 인프라를 구축하고 배포 파이프라인에 취약점 검사를 통합했습니다.",
    careerProjects: [
        {
            ...projectSummariesById.warrant,
            context: "LG CNS 컨소시엄 / 해양경찰 KICS 업무 개선 및 통신사 연계",
            items: [
                {
                    title: "통신사실확인자료 업무 전자화와 통신 3사 연계",
                    text: "팩스와 이메일로 처리하던 업무를 전자영장 시스템과 연계했습니다. 기존 업무 분석부터 화면·API·배치 개선까지 맡아 EAI 연계 서버를 통해 SFTP로 요청 XML과 회신 자료를 주고받도록 구현했습니다.",
                },
                {
                    title: "별정통신사 연계 단독 분석·설계",
                    text: `${warrantTelecom.design} ${warrantTelecom.delivery}`,
                },
                {
                    title: "이중화 서버의 작업 선점과 트랜잭션 분리",
                    text: "프로세스 내부 잠금으로는 서버 간 동시 실행을 막을 수 없어 Oracle의 FOR UPDATE SKIP LOCKED로 작업을 선점하고 처리 상태를 저장했습니다. 외부 API는 트랜잭션 밖에서 호출하고 결과를 별도 트랜잭션에 반영했습니다.",
                    verification: `성능 검증: ${warrantPerformanceSummary}`,
                },
                {
                    title: "팀 개발환경 구성과 기술 공유",
                    text: "Eclipse와 IntelliJ에서 KICS를 실행할 수 있도록 Nexus 의존성과 빌드 환경을 구성하고 팀에 Git 사용법과 코드 규칙을 교육했습니다.",
                },
            ],
        },
        {
            ...projectSummariesById.defense,
            context: "국방부 산하 4개 기관 연계 / 군교정 업무 개발 및 운영 대응",
            items: [
                {
                    title: "군교정 업무 화면과 기관별 자료 연계",
                    text: "군교정 업무 화면을 개발하고 군사법원·군검찰·군사경찰이 보낸 인적정보와 영장정보를 기관별 배치에서 검증·변환해 군교정 DB에 반영했습니다.",
                },
                {
                    title: "폐쇄망에서 중단된 배치 복구",
                    text: "Jenkins 실행 이력, JEUS 로그와 Tibero 데이터를 대조해 실패 단계를 찾았습니다. 해당 기관의 배치를 재실행하고 군교정 DB 반영까지 확인했습니다.",
                },
                {
                    title: "상태 변경 요청 검증과 대용량 파일 업로드",
                    text: "WebSquare의 상태 변경 요청에 CSRF 토큰을 포함하고 서버 필터에서 누락·불일치를 차단했습니다. 대용량 파일은 서버가 권한과 파일 정보를 검증해 Presigned URL을 발급하고 브라우저가 저장소로 직접 전송하도록 구현했습니다.",
                },
            ],
        },
    ],
    personalProjects: [
        {
            ...projectSummariesById.happygallery,
            context:
                "공방 상품 판매와 클래스 예약 서비스를 설계하고 React 사용자·관리자 화면과 Spring Boot API를 개발했습니다. OpenAPI 명세로 TypeScript 클라이언트를 생성하고 CI에서 재생성 결과와 저장소의 차이를 검사합니다.",
            items: [
                {
                    title: "결제 승인 후 복구와 중복 환불 방지",
                    text: "주문 ID로 승인 여부를 확인하고 승인 후 처리가 중단되면 저장한 요청으로 복구합니다. 주문을 생성할 수 없으면 보상 환불을 요청합니다. 환불은 결제 키로 취소 내역을 조회해 요청별 UUID와 금액을 대조합니다. 모의 결제사로 중복 요청을 검증했습니다.",
                },
                {
                    title: "동시 예약과 주문의 정합성",
                    text: "예약 슬롯과 상품 재고에 비관적 잠금을 적용하고 잠금 순서를 고정했습니다. 남은 자리와 재고가 각각 1개일 때 동시에 요청해 한 건만 성공하는지 통합 테스트로 확인했습니다.",
                },
                {
                    title: "Outbox와 Worker를 통한 알림 처리",
                    text: "주문과 알림 요청을 같은 트랜잭션에 저장합니다. Worker는 알림톡과 대체 SMS 대기열에 모두 자리를 확보한 뒤 Outbox 작업을 선점합니다. 한쪽이 포화되면 확보한 자리를 반환하고 시도 횟수를 소모하지 않습니다.",
                },
                {
                    title: "개인정보 암호화와 전화번호 검색",
                    text: "전화번호와 주소를 AES-GCM으로 암호화하고 전화번호 일치 검색에는 HMAC 블라인드 인덱스를 사용했습니다.",
                },
                {
                    title: "취약점 검사와 배포 자동화",
                    text: "GitHub Actions에서 테스트와 Trivy 이미지 검사를 병렬로 실행합니다. 필수 검사를 통과한 이미지를 재빌드 없이 게시하고 GitOps 브랜치에 이미지 해시를 기록합니다. Argo CD가 해당 버전을 k3s에 배포하도록 구성했습니다.",
                },
                {
                    title: "롤링 배포 중 DB 호환성 검증",
                    text: "구버전과 신버전이 공존하는 동안 기존 열을 유지하도록 스키마 변경을 단계별로 분리했습니다. CI에서 SQL 변경 범위와 순서를 검사하고 배포 직전에는 Flyway 적용 이력과 실행 중인 API·Worker 버전을 대조합니다.",
                },
                {
                    title: "배포 중 지표 갱신 지연 경보 대응",
                    text: "배포 중 업무 배치를 중단하면 미처리 작업 지표 갱신까지 중단돼 경보가 발생했습니다. 업무 배치에는 잠금을 유지하고 조회 전용 지표 수집을 분리했습니다. 경보 재발 여부는 운영 환경에서 추가 확인이 필요합니다.",
                },
            ],
            verification:
                "GitHub Actions에서 이미지 게시와 GitOps 브랜치 갱신까지 확인했습니다. 실제 Toss·NHN·네이버 계정 연동은 확인하지 않았습니다.",
        },
    ],
}
