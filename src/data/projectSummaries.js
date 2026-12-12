import { warrantTelecom } from "./warrantEvidence.js"
export const projectSummaries = [
    {
        id: "warrant",
        homeHighlight: "SKIP LOCKED로 중복 실행을 막았습니다",
        homeCategory: "career",
        collaboration: "LG CNS 컨소시엄 참여",
        agencyScope: "5개 기관 연계 시스템",
        index: "01",
        projectType: "career",
        presentation: "career-case",
        title: "전송형 전자영장 시스템",
        navigationLabel: "전자영장",
        eyebrow: "BEINTECH / LG CNS 컨소시엄 / 해양경찰 KICS 전자영장 연계",
        homeSummary:
            "해양경찰 KICS의 통신사실확인자료 요청 화면과 연계 API, 배치를 개선했습니다. 별정통신사 연계에서는 요청 발송과 실패 건 재처리를 구현하고, 회신 배치 담당자와 파일 수신 및 DB 갱신 규칙을 공유했습니다.",
        summary: `해양경찰 KICS의 업무 화면과 연계 API, 배치를 개발하고 통신 3사와 EAI/SFTP 방식으로 자료를 주고받도록 구현했습니다. ${warrantTelecom.design}`,
        homeStory:
            "이중화 연계 서버에서 SKIP LOCKED로 중복 실행을 막았습니다. 외부 API는 트랜잭션 밖에서 호출하고, 중단된 작업은 설정한 시간이 지나면 재처리합니다.",
        period: "2026.03.24 — 현재",
        route: "/projects/e-warrant",
        tags: ["Java 11", "Spring Boot 2.6", "Spring Batch", "Oracle Database", "WebSquare"],
        visual: "warrant",
        stage: "운영 중",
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
            "공방의 상품 주문과 클래스 예약을 받고, 스마트스토어 주문과 재고를 동기화하는 서비스입니다. React로 사용자와 관리자 화면을, Spring Boot로 주문 및 예약 API를 개발했습니다.",
        liveSite: {
            label: "서비스 보기",
            href: "https://happy-gallery.com",
            note: "배포된 공방 홈페이지, 작품과 클래스 안내",
        },
        homeRepository: {
            label: "GitHub",
            href: "https://github.com/ljkhyeong/happyGallery",
        },
        summary:
            "공방 상품 주문과 클래스 예약을 처리합니다. React 화면과 Spring Boot API를 개발하고, 스마트스토어 주문과 재고를 동기화했습니다.",
        homeStory:
            "결제사 응답이 유실되면 주문 ID로 승인 여부를 확인하고 결제 키로 취소 내역을 조회합니다. 환불 요청별 UUID와 금액을 대조해 중복 환불을 막습니다. 미전송 알림은 별도 Worker가 Outbox에서 읽어 처리합니다.",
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
        homeStory:
            "통합 모니터링이 없는 폐쇄망에서 실행 이력, 서버 로그와 DB 상태를 대조해 중단된 배치를 복구했습니다.",
        summary:
            "국방부 산하 4개 기관의 자료를 연계하는 폐쇄망 시스템입니다. 수용자 자료 반영 배치, CSRF 토큰 검증과 Presigned URL 기반 대용량 파일 업로드를 개발했습니다. 운영 중 멈춘 배치는 Jenkins, JEUS, Tibero 기록을 대조해 실패 단계를 찾고 복구했습니다.",
        period: "2024.06.23 — 2026.01.30",
        route: "/projects/defense",
        tags: ["Java 8", "전자정부 표준프레임워크 4.1", "MyBatis", "Tibero", "Jenkins"],
        visual: "defense",
        stage: "종료",
        visibility: "담당 범위만 공개",
    },
]

export const projectSummariesById = Object.fromEntries(
    projectSummaries.map((project) => [project.id, project]),
)
