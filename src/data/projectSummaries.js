import { warrantOperation, warrantTelecom } from "./warrantEvidence.js"

export const projectSummaries = [
    {
        id: "warrant",
        homeHighlight: "같은 전자영장 요청이 중복 발송되지 않도록 설계했습니다",
        homeCategory: "career",
        collaboration: "LG CNS 컨소시엄",
        agencyScope: "5개 기관 연계 시스템",
        index: "01",
        projectType: "career",
        presentation: "career-case",
        title: "전송형 전자영장 시스템",
        navigationLabel: "전자영장",
        eyebrow: "BEINTECH / LG CNS 컨소시엄 / 해양경찰 KICS 전자영장 연계",
        homeSummary:
            "해양경찰 KICS의 통신사실확인자료 요청 화면과 연계 API, 배치를 개선했습니다. 별정통신사 연계에서는 요청 발송과 실패 건 재처리를 구현하고, 회신 배치 담당자와 파일 수신 및 DB 갱신 규칙을 공유했습니다.",
        summary: `해양경찰 KICS의 업무 화면과 연계 API, 배치를 개발하고 통신 3사와 EAI/SFTP 방식으로 자료를 주고받도록 구현했습니다. ${warrantTelecom.design} ${warrantOperation.telecom}`,
        homeStory:
            "같은 전자영장 요청이 중복 발송되지 않도록 설계했습니다. 두 서버 중 한 대만 요청을 처리하도록 SKIP LOCKED로 작업을 선점하고, 중단된 작업은 일정 시간이 지나면 재처리합니다.",
        period: "2026.03.24 — 현재",
        route: "/projects/e-warrant",
        tags: ["Java 11", "Spring Boot 2.6", "Spring Batch", "Oracle Database", "WebSquare"],
        visual: "warrant",
        stage: warrantOperation.stage,
        visibility: "담당 구현과 테스트 요약 공개",
    },
    {
        id: "happygallery",
        homeHighlight: "주문 ID로 승인 여부를 확인하고 결제 키로 취소 내역을 조회합니다",
        homeCategory: "personal",
        index: "02",
        projectType: "personal",
        presentation: "featured",
        title: "HappyGallery",
        navigationLabel: "HappyGallery",
        eyebrow: "공방 상품 판매와 예약 서비스",
        homeSummary:
            "공방 고객은 작품을 주문하고 클래스를 예약할 수 있습니다. 운영자는 자사몰과 스마트스토어의 주문과 재고를 한곳에서 관리합니다.",
        liveSite: {
            label: "Link",
            href: "https://happy-gallery.com",
            note: "배포된 공방 홈페이지, 작품과 클래스 안내",
        },
        homeRepository: {
            label: "GitHub",
            href: "https://github.com/ljkhyeong/happyGallery",
        },
        summary:
            "공방의 온라인 스토어와 클래스 예약 시스템을 개발했습니다. 결제사 응답이 없을 때는 주문 번호로 승인 여부를 먼저 확인해 중복 결제를 막았습니다.",
        homeStory:
            "결제사 응답이 없으면 주문 ID로 승인 여부를 확인하고 결제 키로 취소 내역을 조회합니다. 환불 요청별 UUID와 금액을 대조해 이미 처리된 환불을 다시 요청하지 않도록 했습니다.",
        homeCheck: "결제와 환불은 모의 결제사로 검증했습니다.",
        coverScreenshot: {
            id: "product-options",
            src: "happygallery-product-options.webp",
            label: "상품 옵션",
            caption: "색상과 각인 선택, 옵션별 가격과 주문 가능 수량",
            alt: "happyGallery 상품 상세에서 색상과 각인 문구를 고르고 옵션 조합별 가격과 추가 가능 수량을 확인하는 주문표",
            note: "테스트 데이터로 촬영한 화면",
            width: 1440,
            height: 960,
        },
        period: "2026.02.21 — 현재",
        route: "/projects/happygallery",
        tags: ["Java 25", "Spring Boot 4.1", "React 19", "MySQL / Redis"],
        visual: "gallery",
        stage: "배포 완료",
        visibility: "서비스와 저장소 공개",
    },
    {
        id: "defense",
        homeHighlight: "중단된 배치를 복구했습니다",
        homeCategory: "career",
        agencyScope: "국방부 산하 4개 기관 연계 시스템",
        index: "02",
        projectType: "career",
        presentation: "career-case",
        title: "차세대 군사법 정보 시스템",
        navigationLabel: "군사법",
        eyebrow: "BEINTECH / 국방부 산하 4개 기관 연계 / 백엔드 개발과 운영",
        homeSummary:
            "군사법원, 군검찰, 군사경찰의 수용자 자료를 군교정 DB에 반영하는 배치를 개발했습니다. CSRF 토큰 검증과 Presigned URL 기반 대용량 파일 업로드도 구현했습니다.",
        homeStory: "폐쇄망에서 통합 모니터링 도구 없이 중단된 배치를 복구했습니다.",
        summary:
            "국방부 산하 4개 기관의 자료를 연계하는 폐쇄망 시스템입니다. 수용자 자료 반영 배치, CSRF 토큰 검증과 Presigned URL 기반 대용량 파일 업로드를 개발했습니다. 운영 중 멈춘 배치는 Jenkins, JEUS, Tibero 기록을 대조해 실패 단계를 찾고 복구했습니다.",
        period: "2024.06.23 — 2026.01.30",
        route: "/projects/defense",
        tags: ["Java 8", "전자정부 표준프레임워크 4.1", "MyBatis", "Jenkins"],
        visual: "defense",
        stage: "종료",
        visibility: "담당 범위만 공개",
    },
    {
        id: "rag",
        homeCategory: "personal",
        projectType: "personal",
        title: "포트폴리오 문서 검색(RAG)",
        navigationLabel: "문서 검색(RAG)",
        eyebrow: "공개 기술 문서 검색과 AI 답변",
        summary:
            "공개 문서에서 근거를 찾아 답변하는 AI 검색 기능을 개발했습니다. 간접 프롬프트 인젝션에 대비해 문서 속 명령은 인용 자료로만 다루도록 지시했습니다. 모델이 전달받지 않은 출처를 인용하면 서버는 검색 결과만 반환합니다.",
        homeSummary:
            "프로젝트 구현에 관해 질문하면 관련 문서를 찾고, AI 답변의 각 문단에서 근거로 쓴 원문을 펼쳐 볼 수 있습니다.",
        exampleQuestion: "결제와 환불 중복 처리를 어떻게 막았나요?",
        liveSite: { label: "직접 검색", href: "/search" },
        homeRepository: {
            label: "GitHub",
            href: "https://github.com/ljkhyeong/portfolio/tree/main/knowledge-api",
        },
        period: "2026.08.23 — 현재",
        route: "/projects/rag",
        tags: ["Java 21", "Spring Boot 4.1", "Spring AI", "Elasticsearch", "React 18"],
        visual: "knowledge",
        stage: "운영 중",
        visibility: "서비스와 저장소 공개",
    },
]

export const projectSummariesById = Object.fromEntries(
    projectSummaries.map((project) => [project.id, project]),
)
