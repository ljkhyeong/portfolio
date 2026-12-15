export const homeHeroContent = {
    role: "풀스택 개발자",
    title: "DevSecOps 지향",
    introduction:
        "실무와 개인 프로젝트에서 프론트엔드와 백엔드를 개발했습니다. 개인 프로젝트에서는 목적 및 사용량에 맞는 인프라를 구축하고 취약점 및 호환성 검사를 통과한 이미지만 무중단 배포하는 CI/CD 파이프라인을 구축했습니다.",
    headline: "개발과 운영 전 과정에 보안을 적용하는 DevSecOps를 지향합니다.",
    summary:
        "실무와 개인 프로젝트에서 프론트엔드와 백엔드를 모두 개발했습니다. 전송형 전자영장 시스템에서는 별정통신사 연계를 단독으로 분석·설계했습니다. 통신사 규약에 맞춰 DB 테이블을 설계하고 요청 발송은 연계 시스템이, 회신 처리는 배치 시스템이 맡도록 분리했습니다. HappyGallery에서는 인프라를 구축하고 CI/CD 파이프라인에 Trivy를 연동해 취약점 검사를 통과한 컨테이너 이미지만 자동 배포하도록 구성했습니다.",
}

export const homeQuestions = [
    {
        topic: "프론트엔드",
        title: "상품을 탐색할 때 불필요한 요청을 어떻게 줄였을까?",
        cases: [
            {
                title: "첫 화면 · SSR",
                text: "공개 상품 정보는 서버에서 HTML에 반영",
                target: "?case=08#project-problems",
            },
            {
                title: "상품 목록 · TanStack Query",
                text: "필터별 조회 결과는 1분, 카테고리는 5분간 재사용",
                target: "?case=17#project-problems",
            },
            {
                title: "후기 · 커서 페이지네이션",
                text: "더 보기를 누르면 다음 페이지의 후기만 요청",
                target: "?case=17#project-problems",
            },
        ],
    },
    {
        topic: "백엔드",
        title: "동시 요청과 재시도에서 중복과 누락을 어떻게 막을까?",
        cases: [
            {
                title: "환불 · 멱등 키",
                text: "환불 요청마다 UUID를 발급하고 응답이 없으면 취소 내역 조회",
                target: "?case=02#project-problems",
            },
            {
                title: "알림 · Outbox",
                text: "주문과 알림을 한 트랜잭션에 저장하고 Worker가 미발송 건 재처리",
                target: "?case=03#project-problems",
            },
            {
                title: "전자영장 · SKIP LOCKED",
                text: "다른 서버가 잠근 행을 제외하고 처리할 요청을 선점",
                project: "warrant",
                target: "?case=04#project-problems",
            },
        ],
    },
    {
        topic: "DevSecOps",
        title: "개발부터 배포까지 보안과 안정성을 어떻게 확보했을까?",
        cases: [
            {
                title: "CI/CD · 무중단 배포",
                text: "취약점과 DB 호환성 검사 통과 후 Argo CD로 롤링 배포",
                target: "#project-delivery",
            },
            {
                title: "IDOR 방지 · CSRF 검증",
                text: "주문 취소 시 소유권 확인, 회원 요청은 CSRF 토큰도 검증",
                target: "#project-ownership",
            },
            {
                title: "Rate Limiting · Circuit Breaker",
                text: "IP별 로그인 요청 제한, 결제사 장애가 반복되면 호출 일시 차단",
                target: "#project-resilience",
            },
        ],
    },
]
