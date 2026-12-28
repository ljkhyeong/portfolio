import { useId } from "react"
import useCenteredDiagramViewport from "./useCenteredDiagramViewport"

// 라벨 배경은 글자 길이에 맞춘다. 상세 화면의 10px 본문 글꼴로 측정하면 한글은 약 9,
// 영문·숫자는 약 6.5, 공백은 약 3 단위를 차지한다. 좌우 여백 8을 더한다.
const LABEL_PADDING = 16
const estimateLabelWidth = (label) =>
    Math.ceil(
        [...label].reduce(
            (width, character) =>
                width + (/[가-힣]/.test(character) ? 9 : character === " " ? 3 : 6.5),
            LABEL_PADDING,
        ),
    )

// 같은 액션을 각 서비스의 워크플로에서 독립적으로 실행한다.
const imagePublication = {
    x: 256,
    width: 208,
    height: 128,
    tag: "공통 GitHub Actions",
    title: ["Trivy 검사와 GHCR 게시"],
    detail: ["필수 검사 통과 후", "검사한 이미지를 그대로 게시", "이미지 다이제스트 기록"],
    kind: "focal",
}

const diagrams = {
    architecture: {
        description:
            "웹 어댑터가 애플리케이션의 입력 포트를 호출합니다. DB와 외부 연동 어댑터는 출력 포트를 구현합니다. 애플리케이션은 도메인에 의존합니다.",
        height: 300,
        zones: [],
        nodes: [
            {
                id: "web",
                x: 12,
                y: 96,
                width: 200,
                height: 108,
                tag: "입력 어댑터",
                title: ["웹 API"],
                detail: ["HTTP 요청과 응답"],
            },
            {
                id: "application",
                x: 290,
                y: 96,
                width: 220,
                height: 108,
                tag: "애플리케이션",
                title: ["주문과 예약 처리"],
                detail: ["입력 포트와 출력 포트"],
                kind: "focal",
            },
            {
                id: "domain",
                x: 586,
                y: 96,
                width: 150,
                height: 108,
                tag: "도메인",
                title: ["업무 규칙"],
                detail: ["주문 상태와 재고"],
            },
            {
                id: "db",
                x: 758,
                y: 8,
                width: 190,
                height: 104,
                tag: "출력 어댑터",
                title: ["DB 접근"],
                detail: ["JPA와 MySQL"],
            },
            {
                id: "external",
                x: 758,
                y: 188,
                width: 190,
                height: 104,
                tag: "출력 어댑터",
                title: ["외부 서비스"],
                detail: ["결제와 알림"],
            },
        ],
        edges: [
            { d: "M212 150 H290" },
            { d: "M510 150 H586", kind: "accent" },
            { d: "M758 60 H400 V96" },
            { d: "M758 240 H400 V204" },
        ],
    },
    delivery: {
        alignStart: true,
        description:
            "HappyGallery와 검색 API는 각자 공통 액션으로 이미지를 검사하고 게시합니다. HappyGallery 배포 PR은 사람이 검토합니다. 백업 예약만 바뀌면 이미지 게시를 생략합니다. 검색은 검증한 버전 PR을 자동 병합합니다. Argo CD는 앱, 백업 예약, 검색을 따로 동기화합니다.",
        height: 416,
        zones: [],
        nodes: [
            {
                id: "gallery-ci",
                x: 8,
                y: 8,
                width: 208,
                height: 128,
                tag: "HappyGallery · 앱",
                title: ["테스트와 이미지 빌드"],
                detail: ["Gradle · npm 캐시", "Docker 레이어 캐시 재사용", "CycloneDX SBOM 생성"],
            },
            {
                id: "gallery-publish",
                ...imagePublication,
                y: 8,
            },
            {
                id: "schedule-ci",
                x: 8,
                y: 160,
                width: 456,
                height: 96,
                tag: "HappyGallery · 백업 예약만 변경",
                title: ["예약 설정만 검증해 후보 갱신"],
                detail: ["앱 빌드와 이미지 게시 생략"],
                kind: "external",
            },
            {
                id: "gallery-pr",
                x: 504,
                y: 48,
                width: 216,
                height: 184,
                tag: "GitOps · HappyGallery",
                title: ["배포 PR 검토 후 병합"],
                detail: [
                    "gitops-production 후보",
                    "원본 커밋과 이미지 대조",
                    "배포 훅 확인",
                    "예약 설정 렌더링 결과 비교",
                    "검토자가 main에 병합",
                ],
            },
            {
                id: "gallery-argo",
                x: 760,
                y: 8,
                width: 192,
                height: 128,
                tag: "Argo CD · 앱",
                title: ["앱 롤링 배포"],
                detail: [
                    "DB 호환성·백업 확인",
                    "Pod 이미지와 HTTPS 확인",
                    "조건 충족 시 앱만 롤백",
                ],
            },
            {
                id: "schedule-argo",
                x: 760,
                y: 160,
                width: 192,
                height: 96,
                tag: "Argo CD · 백업 예약",
                title: ["예약만 동기화"],
                detail: ["앱 롤백 시에도 main 유지"],
            },
            {
                id: "search-ci",
                x: 8,
                y: 280,
                width: 208,
                height: 128,
                tag: "포트폴리오 검색 API",
                title: ["통합 테스트와 빌드"],
                detail: ["Elasticsearch 버전 고정", "검색 품질 평가", "색인 버전 대조"],
            },
            {
                id: "search-publish",
                ...imagePublication,
                y: 280,
            },
            {
                id: "search-pr",
                x: 504,
                y: 280,
                width: 216,
                height: 128,
                tag: "GitOps · 검색 API",
                title: ["버전 PR 자동 병합"],
                detail: [
                    "GitHub App으로 실행 번호 전달",
                    "최신 실행과 다이제스트 대조",
                    "검증한 커밋만 main에 병합",
                ],
            },
            {
                id: "search-argo",
                x: 760,
                y: 280,
                width: 192,
                height: 128,
                tag: "Argo CD · 검색",
                title: ["검색 서비스 교체"],
                detail: [
                    "API · Elasticsearch",
                    "Recreate 방식으로 교체",
                    "상태와 색인 문서 수 확인",
                ],
            },
        ],
        edges: [
            { d: "M216 72 H256" },
            { d: "M464 72 H504", kind: "accent" },
            { d: "M720 72 H760" },
            { d: "M464 208 H504" },
            { d: "M720 208 H760" },
            { d: "M216 344 H256" },
            { d: "M464 344 H504", kind: "accent" },
            { d: "M720 344 H760" },
        ],
    },
    searchDelivery: {
        alignStart: true,
        description:
            "검색 엔진이 바뀌면 포트폴리오 저장소에서 버전 PR을 검증합니다. API나 문서만 바뀌면 기존 검색 엔진을 사용합니다. API 검증 후 두 이미지의 다이제스트를 GitOps PR에서 대조하고 병합하면 Argo CD가 검색 서비스를 동기화합니다.",
        height: 264,
        zones: [],
        nodes: [
            {
                id: "engine-update",
                x: 8,
                y: 8,
                width: 208,
                height: 112,
                tag: "Elasticsearch 변경",
                title: ["검색 엔진 버전 PR"],
                detail: ["Nori 이미지 검사와 게시", "API 검증 후 PR 자동 병합"],
            },
            {
                id: "api-update",
                x: 8,
                y: 144,
                width: 208,
                height: 112,
                tag: "API 또는 공개 문서 변경",
                title: ["기존 검색 엔진 유지"],
                detail: ["고정한 다이제스트로 조회", "검색 엔진 빌드 생략"],
            },
            {
                id: "api-release",
                x: 256,
                y: 64,
                width: 208,
                height: 136,
                tag: "포트폴리오 · main",
                title: ["API 검증과 게시"],
                detail: [
                    "통합 테스트와 검색 평가",
                    "Trivy 검사 후 GHCR 게시",
                    "두 이미지의 버전 기록",
                ],
                kind: "focal",
            },
            {
                id: "release-check",
                x: 504,
                y: 64,
                width: 216,
                height: 136,
                tag: "GitOps · GitHub App 연동",
                title: ["운영 버전 PR"],
                detail: [
                    "최신 API 실행 번호 대조",
                    "두 다이제스트와 배포본 확인",
                    "검증한 커밋만 자동 병합",
                ],
            },
            {
                id: "search-sync",
                x: 760,
                y: 64,
                width: 192,
                height: 136,
                tag: "Argo CD · k3s",
                title: ["검색 서비스 배포"],
                detail: [
                    "Recreate 방식으로 교체",
                    "API 시작 시 색인 동기화",
                    "자료 버전과 문서 수 확인",
                ],
            },
        ],
        edges: [
            { d: "M216 64 H236 V104 H256" },
            { d: "M216 200 H236 V160 H256" },
            { d: "M464 132 H504", kind: "accent" },
            { d: "M720 132 H760" },
        ],
    },
    defense: {
        title: "기관별 수용자 정보를 검증해 군교정 DB에 반영",
        summary:
            "군사법원, 군검찰과 군사경찰의 자료를 기관별 배치에서 검증하고, 중단되면 해당 기관 배치를 다시 실행합니다.",
        description:
            "세 기관에서 수신한 인적정보와 영장정보를 연계 배치가 검증해 군교정 데이터베이스에 반영하고, 중단되면 해당 기관 배치를 다시 실행하는 흐름입니다.",
        height: 480,
        zones: [
            { x: 24, y: 40, width: 216, height: 352, label: "자료 송신 기관" },
            { x: 296, y: 40, width: 248, height: 352, label: "연계와 배치" },
            { x: 600, y: 40, width: 336, height: 352, label: "군교정 업무망" },
        ],
        nodes: [
            {
                id: "court",
                x: 56,
                y: 88,
                width: 152,
                height: 72,
                tag: "연계 기관",
                title: ["군사법원"],
            },
            {
                id: "prosecution",
                x: 56,
                y: 196,
                width: 152,
                height: 72,
                tag: "연계 기관",
                title: ["군검찰"],
            },
            {
                id: "police",
                x: 56,
                y: 304,
                width: 152,
                height: 72,
                tag: "연계 기관",
                title: ["군사경찰"],
            },
            {
                id: "batch",
                x: 320,
                y: 136,
                width: 200,
                height: 160,
                tag: "맡은 배치",
                title: ["수용자 정보", "검증 배치"],
                detail: ["필수값과 형식 확인", "기관별 자료 변환"],
                kind: "focal",
            },
            {
                id: "database",
                x: 624,
                y: 136,
                width: 128,
                height: 160,
                tag: "저장",
                title: ["군교정 DB"],
                detail: ["검증 완료 자료", "처리 단계 기록"],
            },
            {
                id: "result",
                x: 784,
                y: 136,
                width: 128,
                height: 160,
                tag: "결과",
                title: ["수용 업무", "후속 처리"],
                detail: ["업무 시스템 반영"],
            },
        ],
        edges: [
            { d: "M208 124 H272 Q280 124 280 132 V192 Q280 200 288 200 H320" },
            { d: "M208 232 H320", kind: "accent" },
            { d: "M208 340 H272 Q280 340 280 332 V272 Q280 264 288 264 H320" },
            { d: "M520 216 H624" },
            { d: "M752 216 H784" },
            {
                d: "M688 296 V336 Q688 344 680 344 H428 Q420 344 420 336 V296",
                dashed: true,
                label: "중단 단계 확인 후 재실행",
                labelX: 554,
                labelY: 326,
            },
        ],
        note: "실선은 정상 처리, 점선은 중단된 배치의 재실행 경로입니다.",
    },
    knowledge: {
        title: "검색 증강 생성(RAG) 흐름",
        summary:
            "질문과 관련된 공개 문서 문단을 찾아 출처와 함께 보여 주고, 요청하면 그 문단만 근거로 AI 답변을 만듭니다. 임베딩 검색에 실패하면 BM25 검색 결과만 보여 줍니다. 검색 API에 연결할 수 없으면 브라우저에서 직접 검색합니다.",
        description:
            "Elasticsearch에 문단을 색인하고 BM25와 임베딩 검색을 RRF로 결합합니다. 검색 결과는 원문 링크와 함께 표시합니다. 답변 요청 시 선택한 문단만 AI에 전달하고 근거 번호를 검증합니다. BM25 일치 문단이 없으면 AI를 호출하지 않으며, AI 오류가 나도 검색 결과는 유지합니다. 임베딩 생성 또는 유사도 검색 실패 시 BM25 결과를 유지합니다. API 미설정, 연결 실패, 404, 5xx, 시간 초과나 잘못된 응답은 브라우저 키워드 검색으로 전환하고 AI 답변은 제공하지 않습니다. 400과 429는 검색을 다시 시도하지 않고 오류를 안내합니다.",
        height: 776,
        zones: [
            { x: 24, y: 40, width: 912, height: 152, label: "공개 자료 색인" },
            { x: 24, y: 224, width: 912, height: 152, label: "검색" },
            { x: 24, y: 408, width: 912, height: 152, label: "브라우저 검색(검색 결과만 제공)" },
            {
                x: 24,
                y: 592,
                width: 912,
                height: 152,
                label: "답변 생성(서버 검색 결과로 요청할 때만)",
            },
        ],
        nodes: [
            {
                id: "documents",
                x: 56,
                y: 68,
                width: 232,
                height: 104,
                tag: "자료",
                title: ["공개 문서"],
                detail: ["포트폴리오 데이터와", "커밋을 고정한 GitHub 문서"],
            },
            {
                id: "index",
                x: 364,
                y: 68,
                width: 232,
                height: 104,
                tag: "Elasticsearch",
                title: ["문단 색인"],
                detail: ["Nori 형태소 분석", "1024차원 임베딩"],
            },
            {
                id: "question",
                x: 56,
                y: 252,
                width: 232,
                height: 104,
                tag: "입력",
                title: ["질문"],
                detail: ["프로젝트와 문서 종류로", "범위 지정"],
            },
            {
                id: "retrieval",
                x: 364,
                y: 252,
                width: 232,
                height: 104,
                tag: "핵심 처리",
                title: ["BM25 + 임베딩 검색"],
                detail: ["RRF로 두 순위를 결합", "임베딩 검색 실패 → BM25"],
                kind: "focal",
            },
            {
                id: "results",
                x: 672,
                y: 252,
                width: 232,
                height: 104,
                tag: "결과",
                title: ["검색 결과"],
                detail: ["문서별 대표 문단", "원문 링크와 함께 표시"],
            },
            {
                id: "browser",
                x: 364,
                y: 436,
                width: 232,
                height: 104,
                tag: "대체 경로",
                title: ["브라우저 키워드 검색"],
                detail: ["공개 자료와 원문 링크 표시", "AI 답변은 제공하지 않음"],
            },
            {
                id: "evidence",
                x: 56,
                y: 620,
                width: 232,
                height: 104,
                tag: "판단",
                title: ["근거 문단 선택"],
                detail: ["문서당 최대 3개, 12,000자", "BM25 일치 문단 없으면 중단"],
            },
            {
                id: "generation",
                x: 364,
                y: 620,
                width: 232,
                height: 104,
                tag: "핵심 처리",
                title: ["AI 답변 생성"],
                detail: ["선택한 문단만 전달", "자동 재시도 없음"],
                kind: "focal",
            },
            {
                id: "answer",
                x: 672,
                y: 620,
                width: 232,
                height: 104,
                tag: "결과",
                title: ["출처 번호 답변"],
                detail: ["근거 번호를 검증해 [1]로 표시", "실패해도 검색 결과 유지"],
            },
        ],
        edges: [
            { d: "M288 120 H364", label: "문단 분할", labelX: 326, labelY: 108 },
            { d: "M480 172 V252" },
            { d: "M288 304 H364", kind: "accent" },
            { d: "M596 304 H672", kind: "accent" },
            {
                d: "M288 328 H312 Q320 328 320 336 V480 Q320 488 328 488 H364",
                label: "API 미설정",
                labelX: 240,
                labelY: 476,
                dashed: true,
            },
            {
                d: "M480 356 V436",
                label: "API 장애",
                labelX: 480,
                labelY: 392,
                dashed: true,
            },
            {
                d: "M788 356 V576 Q788 584 780 584 H180 Q172 584 172 592 V620",
                dashed: true,
            },
            { d: "M288 672 H364", kind: "accent" },
            { d: "M596 672 H672", kind: "accent" },
        ],
        noteLabel: "확인한 범위",
        note: "API를 연결하지 않으면 브라우저에서 공개 문서를 검색하고 AI 답변은 생성하지 않습니다. API 장애에는 연결 실패, 404, 5xx, 시간 초과와 잘못된 응답이 포함됩니다. 400(잘못된 요청)과 429(요청 제한)는 브라우저 검색으로 전환하지 않고 오류를 안내합니다.",
    },
}

const DiagramNode = ({ node }) => {
    const titleY = node.y + 48
    const detailY = titleY + node.title.length * 20 + 6

    return (
        <g
            className={`editorial-diagram__node editorial-diagram__node--${node.kind ?? "default"} portfolio-flow__node`}
        >
            <rect x={node.x} y={node.y} width={node.width} height={node.height} rx="8" />
            <text className="editorial-diagram__tag" x={node.x + 16} y={node.y + 24}>
                {node.tag}
            </text>
            <text className="editorial-diagram__node-title" x={node.x + 16} y={titleY}>
                {node.title.map((line, index) => (
                    <tspan x={node.x + 16} dy={index === 0 ? 0 : 20} key={line}>
                        {line}
                    </tspan>
                ))}
            </text>
            {node.detail ? (
                <text className="editorial-diagram__node-meta" x={node.x + 16} y={detailY}>
                    {node.detail.map((line, index) => (
                        <tspan x={node.x + 16} dy={index === 0 ? 0 : 18} key={line}>
                            {line}
                        </tspan>
                    ))}
                </text>
            ) : null}
        </g>
    )
}

const PortfolioFlowDiagram = ({ variant, copy }) => {
    const viewportRef = useCenteredDiagramViewport()
    const instanceId = useId().replaceAll(":", "")
    const diagram = copy ? { ...diagrams[variant], ...copy } : diagrams[variant]

    if (!diagram) {
        return null
    }

    const titleId = `${instanceId}-${variant}-title`
    const descriptionId = `${instanceId}-${variant}-description`
    const markerPrefix = `${instanceId}-${variant}-arrow`

    return (
        <figure className={`editorial-diagram portfolio-flow portfolio-flow--${variant}`}>
            <figcaption className="editorial-diagram__header">
                <h3 className="editorial-diagram__title">{diagram.title}</h3>
                <p>{diagram.summary}</p>
            </figcaption>
            <div
                className="editorial-diagram__viewport"
                role="region"
                aria-label={`${diagram.title} 가로 스크롤 영역`}
                tabIndex={0}
                ref={diagram.alignStart ? undefined : viewportRef}
            >
                <svg
                    className="editorial-diagram__canvas portfolio-flow__canvas"
                    viewBox={`0 0 960 ${diagram.height}`}
                    role="img"
                    aria-labelledby={`${titleId} ${descriptionId}`}
                >
                    <title id={titleId}>{diagram.title}</title>
                    <desc id={descriptionId}>{diagram.description}</desc>
                    <defs>
                        {[
                            ["default", "editorial-diagram__marker--muted"],
                            ["accent", "editorial-diagram__marker--accent"],
                        ].map(([kind, className]) => (
                            <marker
                                id={`${markerPrefix}-${kind}`}
                                key={kind}
                                markerWidth="8"
                                markerHeight="8"
                                refX="7"
                                refY="4"
                                orient="auto"
                            >
                                <path className={className} d="M0,0 L8,4 L0,8 Z" />
                            </marker>
                        ))}
                    </defs>

                    <rect
                        className="editorial-diagram__paper"
                        width="960"
                        height={diagram.height}
                    />
                    <g className="editorial-diagram__zones">
                        {diagram.zones.map((zone) => (
                            <g key={zone.label}>
                                <rect
                                    className="editorial-diagram__zone"
                                    x={zone.x}
                                    y={zone.y}
                                    width={zone.width}
                                    height={zone.height}
                                    rx="8"
                                />
                                <rect
                                    className="editorial-diagram__label-mask"
                                    x={zone.x + 16}
                                    y={zone.y - 4}
                                    width={estimateLabelWidth(zone.label)}
                                    height="24"
                                    rx="2"
                                />
                                <text
                                    className="editorial-diagram__zone-label"
                                    x={zone.x + 24}
                                    y={zone.y + 13}
                                >
                                    {zone.label}
                                </text>
                            </g>
                        ))}
                    </g>

                    <g className="portfolio-flow__edges" aria-hidden="true">
                        {diagram.edges.map((edge, index) => (
                            <g key={`${edge.d}-${index}`}>
                                <path
                                    className={`editorial-diagram__connector editorial-diagram__connector--${edge.kind === "accent" ? "accent" : "muted"}${edge.dashed ? " editorial-diagram__connector--dashed" : ""}`}
                                    d={edge.d}
                                    markerEnd={
                                        edge.join
                                            ? undefined
                                            : `url(#${markerPrefix}-${edge.kind === "accent" ? "accent" : "default"})`
                                    }
                                />
                                {edge.label ? (
                                    <g className="portfolio-flow__edge-label">
                                        <rect
                                            className="editorial-diagram__label-mask"
                                            x={edge.labelX - estimateLabelWidth(edge.label) / 2}
                                            y={edge.labelY - 18}
                                            width={estimateLabelWidth(edge.label)}
                                            height="24"
                                            rx="2"
                                        />
                                        <text
                                            className="editorial-diagram__connector-label"
                                            x={edge.labelX}
                                            y={edge.labelY}
                                            textAnchor="middle"
                                        >
                                            {edge.label}
                                        </text>
                                    </g>
                                ) : null}
                            </g>
                        ))}
                    </g>

                    <g className="portfolio-flow__nodes">
                        {diagram.nodes.map((node) => (
                            <DiagramNode key={node.id} node={node} />
                        ))}
                    </g>
                </svg>
            </div>
            <p className="portfolio-flow__note">
                {diagram.noteLabel ? <strong>{diagram.noteLabel}</strong> : null}
                {diagram.noteLabel ? " " : null}
                {diagram.note}
            </p>
        </figure>
    )
}

export default PortfolioFlowDiagram
