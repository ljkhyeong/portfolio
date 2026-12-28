export const homeHeroContent = {
    title: "DevSecOps 지향",
    productIntroduction:
        "사용자가 겪는 문제를 분석하고, 서비스 정책 설계부터 개발과 배포, 운영까지 직접 맡습니다.",
    approach:
        "AI가 놓칠 수 있는 데이터 정합성 문제, 보안 취약점, 운영 장애 요인을 찾아 보완하는 개발자입니다.",
    approachNote:
        "꾸준한 학습으로 쌓은 개발 지식 / 동시성·접근 권한·장애 복구 시나리오 검증 및 정적 분석·취약점 진단 도구 활용 경험",
    introduction: "실무와 개인 프로젝트에서 프론트엔드와 백엔드를 개발했습니다.",
    personalProjectIntroduction:
        "GitHub Actions에서 HappyGallery와 포트폴리오 검색 API의 취약점 검사와 이미지 게시 절차를 공통화했습니다. Argo CD에서는 두 서비스와 백업 예약을 독립적으로 관리합니다.",
    headline: "개발과 운영 전 과정에 보안을 적용하는 DevSecOps를 지향합니다.",
    summary:
        "실무와 개인 프로젝트에서 프론트엔드와 백엔드를 모두 개발했습니다. 전송형 전자영장 시스템에서는 별정통신사 연계를 단독으로 분석·설계했습니다. 통신사 규약에 맞춰 DB 테이블을 설계하고 요청 발송은 연계 시스템이, 회신 처리는 배치 시스템이 맡도록 분리했습니다. HappyGallery와 포트폴리오 검색 API의 Trivy 검사와 이미지 게시 절차를 공통화했습니다. Argo CD에서 앱과 백업 예약을 분리해 앱만 롤백할 수 있도록 구현했습니다.",
}

export const homeQuestions = [
    {
        topic: "프론트엔드",
        title: "API 변경은 어떻게 반영하고 중복 요청은 어떻게 줄일까?",
        cases: [
            {
                title: "OpenAPI · Orval",
                text: "API 명세로 타입과 호출 함수를 자동 생성하고 CI에서 변경 누락 검증",
                target: "?case=19#project-problems",
            },
            {
                title: "첫 화면 · SSR",
                text: "공개 상품 정보는 서버에서 HTML에 반영",
                target: "?case=08#project-problems",
            },
            {
                title: "목록과 후기 · TanStack Query",
                text: "상품 목록은 필터별로 캐싱하고 후기는 커서 페이지네이션으로 추가 조회",
                target: "?case=17#project-problems",
            },
        ],
    },
    {
        topic: "백엔드",
        title: "요청이 몰려도 데이터를 안전하게 처리하려면?",
        cases: [
            {
                title: "예약과 재고 · 비관적 락",
                text: "정원과 재고를 확인하기 전에 해당 행을 잠가 초과 예약과 판매 방지",
                target: "?case=04#project-problems",
            },
            {
                title: "환불 · 멱등 키",
                text: "환불 요청마다 UUID를 발급하고 응답이 없으면 취소 내역 조회",
                target: "?case=02#project-problems",
            },
            {
                title: "알림 · Outbox 패턴",
                text: "주문과 알림을 한 트랜잭션에 저장하고 Worker가 미발송 건 재처리",
                target: "?case=03#project-problems",
            },
            {
                title: "FOR UPDATE SKIP LOCKED",
                text: "다른 서버가 잠근 행을 제외하고 처리할 요청을 선점",
                project: "warrant",
                target: "?case=04#project-problems",
            },
            {
                title: "IDOR 방지 · CSRF 검증",
                text: "주문 취소 시 소유권 확인, 회원 요청은 CSRF 토큰도 검증",
                target: "?case=20#project-problems",
            },
            {
                title: "Rate Limiting · Circuit Breaker",
                text: "IP별 로그인 요청 제한, 결제사 장애가 반복되면 호출 일시 차단",
                target: "?case=21#project-problems",
            },
        ],
    },
    {
        topic: "DevSecOps",
        title: "여러 서비스를 함께 운영하면서 배포는 어떻게 분리할까?",
        cases: [
            {
                title: "공통 CI/CD · Argo CD",
                text: "HappyGallery는 배포 후보를 직접 검토하고 검색은 검증한 버전 PR을 자동 병합",
                target: "#project-delivery",
            },
            {
                title: "검색 API · GitOps",
                text: "통합 테스트를 통과한 API와 Elasticsearch 버전을 함께 배포",
                project: "rag",
                target: "#project-delivery",
            },
            {
                title: "롤링 배포 · 자동 롤백",
                text: "앱 이미지만 바뀐 배포가 실패하면 백업 예약을 유지하고 앱만 복구",
                target: "?case=06#project-problems",
            },
            {
                title: "Renovate · Trivy",
                text: "의존성 보안 업데이트 PR 자동 생성, 이미지 취약점 검사",
                target: "#project-updates",
            },
            {
                title: "DB 호환성 · Flyway",
                text: "DB 변경 이력과 실행 중인 API·Worker 버전을 배포 전에 대조",
                target: "#project-compatibility",
            },
        ],
    },
]
