import { warrantOperation } from "./warrantEvidence.js"

export const projectOgCards = [
    {
        id: "e-warrant",
        route: "/projects/e-warrant",
        title: ["전송형", "전자영장 시스템"],
        category: `LG CNS 컨소시엄 / 5개 기관 연계 / ${warrantOperation.stage}`,
        description: "별정통신사 연계 규약을 분석해\nDB 테이블과 발송·회신 구조를 설계했습니다.",
        caption: "해양경찰 KICS와 전자영장 시스템",
        steps: [
            ["해양경찰 KICS 서버", "영장과 자료 요청"],
            ["해양경찰 연계 서버", "맡은 부분, 연계 기능과 배치"],
            ["전자영장 시스템", "5개 기관과 피집행기관 연결"],
        ],
    },
    {
        id: "happygallery",
        route: "/projects/happygallery",
        title: ["HappyGallery"],
        category: "개인 프로젝트 / 공방 주문과 예약",
        description: "결제와 예약의 중복 처리를 막고\n취약점 검사와 배포를 자동화했습니다.",
        caption: "검사를 통과한 이미지의 배포 과정",
        steps: [
            ["공통 GitHub Actions", "Trivy 검사 후 GHCR 게시"],
            ["GitOps 배포 PR", "배포 후보 대조 후 main 병합"],
            ["Argo CD", "앱과 백업 예약을 분리해 동기화"],
        ],
    },
    {
        id: "defense",
        route: "/projects/defense",
        title: ["차세대", "군사법 정보 시스템"],
        category: "경력 프로젝트 / 국방부 산하 4개 기관 연계",
        description: "수용자 자료 검증 배치와\nPresigned URL 업로드를 개발했습니다.",
        caption: "수용자 자료 검증과 군교정 DB 반영",
        steps: [
            ["군사법원, 군검찰, 군사경찰", "기관별 자료 수신"],
            ["자료 검증 배치", "인적정보와 영장정보 검증"],
            ["군교정 DB 반영", "검증한 수용자 정보 저장"],
        ],
    },
    {
        id: "rag",
        route: "/projects/rag",
        title: ["포트폴리오", "문서 검색(RAG)"],
        category: "개인 프로젝트 / Elasticsearch · Spring AI",
        description: "공개 문서에서 답변의 근거를 찾고\n서버에서 문단별 출처를 검증합니다.",
        caption: "AI 답변과 원문을 연결하는 과정",
        steps: [
            ["공개 문서 검색", "키워드와 벡터 검색 순위를 결합"],
            ["답변 생성", "검색한 문단과 허용한 인용 번호 전달"],
            ["인용 검증", "목록 밖 번호가 있으면 검색 결과만 표시"],
        ],
    },
].map((card) => ({ ...card, image: `/og/${card.id}.png` }))

export const projectOgCardsById = Object.fromEntries(projectOgCards.map((card) => [card.id, card]))

export const projectOgImagesByRoute = Object.fromEntries(
    projectOgCards.map((card) => [card.route, card.image]),
)
