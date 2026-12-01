import { useId } from "react"
import { youthPolicyCoverage } from "../../../data/projectSummaries"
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

const diagrams = {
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
    webrtc: {
        title: "강의 영상을 WebRTC 실시간 시청과 HLS 다시보기로 분리",
        summary:
            "실시간 강의는 mediasoup에서 WebRTC로 전송하고, RTP 출력은 FFmpeg와 GStreamer에서 HLS로 변환해 다시보기에 사용합니다.",
        description:
            "강의 영상 입력을 mediasoup에서 WebRTC 실시간 전송과 RTP 출력으로 나누고, RTP는 FFmpeg와 GStreamer에서 HLS로 변환해 React 다시보기 화면에 제공하는 흐름입니다.",
        height: 480,
        zones: [
            { x: 24, y: 40, width: 208, height: 352, label: "미디어 라우터" },
            { x: 280, y: 40, width: 400, height: 352, label: "미디어 처리" },
            { x: 728, y: 40, width: 208, height: 352, label: "React 클라이언트" },
        ],
        nodes: [
            {
                id: "mediasoup",
                x: 56,
                y: 160,
                width: 144,
                height: 112,
                tag: "미디어 서버",
                title: ["mediasoup"],
                detail: ["강의 영상 입력"],
                kind: "focal",
            },
            {
                id: "webrtc",
                x: 312,
                y: 72,
                width: 160,
                height: 96,
                tag: "실시간 전송",
                title: ["WebRTC 전송"],
                detail: ["낮은 지연 재생"],
            },
            {
                id: "live-client",
                x: 760,
                y: 72,
                width: 144,
                height: 96,
                tag: "결과",
                title: ["실시간 시청"],
                detail: ["React 화면"],
            },
            {
                id: "rtp",
                x: 312,
                y: 272,
                width: 160,
                height: 96,
                tag: "영상 출력",
                title: ["RTP 출력"],
                detail: ["다시보기 원본"],
            },
            {
                id: "transcode",
                x: 504,
                y: 272,
                width: 160,
                height: 96,
                tag: "맡은 변환 서버",
                title: ["FFmpeg /", "GStreamer"],
                detail: ["HLS 세그먼트 생성"],
            },
            {
                id: "replay-client",
                x: 760,
                y: 272,
                width: 144,
                height: 96,
                tag: "결과",
                title: ["지난 구간 재생"],
                detail: ["React HLS 화면"],
            },
        ],
        edges: [
            {
                d: "M200 188 H248 Q256 188 256 180 V128 Q256 120 264 120 H312",
                kind: "accent",
            },
            { d: "M472 120 H760", label: "WebRTC", labelX: 616, labelY: 108 },
            { d: "M200 244 H248 Q256 244 256 252 V312 Q256 320 264 320 H312" },
            { d: "M472 320 H504" },
            { d: "M664 320 H760", label: "HLS", labelX: 712, labelY: 308 },
        ],
        note: "실시간 영상은 WebRTC로, 지난 구간은 HLS 재생 목록과 세그먼트로 제공합니다.",
    },
    "intent-trace": {
        title: "변경 기록 공개와 기존 기록 대체",
        summary:
            "공개 요청 시 작성자 확인과 코드 상태 일치를 검사합니다. 새 기록으로 대체한 뒤에도 기존 기록을 조회할 수 있습니다.",
        description:
            "사용자 요청과 코드 근거를 기록하고, 작성자 확인 뒤 공개 요청 때 제출된 코드 상태를 비교해 일치하면 공개하고 다르면 거절합니다. 새 기록으로 대체한 기존 기록에는 대체 상태와 새 기록의 링크를 남깁니다.",
        height: 552,
        zones: [
            { x: 24, y: 40, width: 912, height: 288, label: "기록 공개" },
            { x: 24, y: 360, width: 912, height: 152, label: "기록 대체" },
        ],
        nodes: [
            {
                id: "record",
                x: 48,
                y: 88,
                width: 168,
                height: 104,
                tag: "기록",
                title: ["변경 기록"],
                detail: ["사용자 요청과 코드 위치", "검증 결과"],
            },
            {
                id: "author-confirmation",
                x: 288,
                y: 88,
                width: 152,
                height: 104,
                tag: "작성자",
                title: ["작성자 확인"],
                detail: ["확인한 코드 상태"],
            },
            {
                id: "publish-gate",
                x: 496,
                y: 88,
                width: 192,
                height: 104,
                tag: "공개 검사",
                title: ["공개 요청 검증"],
                detail: ["제출된 코드 상태 비교"],
                kind: "focal",
            },
            {
                id: "published",
                x: 760,
                y: 88,
                width: 144,
                height: 104,
                tag: "공개됨",
                title: ["기록 조회"],
                detail: ["웹 / IntelliJ / Zed"],
            },
            {
                id: "rejected",
                x: 496,
                y: 232,
                width: 192,
                height: 72,
                tag: "거절됨",
                title: ["공개 거절"],
                kind: "external",
            },
            {
                id: "replacement",
                x: 48,
                y: 392,
                width: 208,
                height: 96,
                tag: "새 기록",
                title: ["새 기록 공개"],
                detail: ["대체할 기록을 먼저 공개"],
            },
            {
                id: "supersede-request",
                x: 360,
                y: 392,
                width: 208,
                height: 96,
                tag: "대체 요청",
                title: ["기존 기록 대체 요청"],
                detail: ["작성자의 별도 요청"],
            },
            {
                id: "superseded",
                x: 712,
                y: 392,
                width: 192,
                height: 96,
                tag: "대체됨",
                title: ["새 기록으로 대체"],
                detail: ["기존 기록 조회 가능"],
            },
        ],
        edges: [
            { d: "M216 140 H288" },
            { d: "M440 140 H496" },
            {
                d: "M688 140 H760",
                kind: "accent",
                label: "일치",
                labelX: 724,
                labelY: 128,
            },
            {
                d: "M592 192 V232",
                label: "불일치",
                labelX: 636,
                labelY: 216,
            },
            { d: "M256 440 H360" },
            { d: "M568 440 H712" },
        ],
        note: "기존 기록을 대체하려면 새 기록을 먼저 공개해야 합니다. 대체된 기록에는 대체됨(SUPERSEDED) 상태와 새 기록의 링크를 남깁니다.",
    },
    "youth-policy-mate": {
        title: "공개 정책 조회와 조건 확인, 일정, 알림",
        summary:
            "수집한 정책과 검토한 질문으로 신청 조건을 확인하고, 저장한 관심 정책의 마감 일정과 알림을 제공합니다.",
        description:
            "Next.js에서 정책과 조건을 확인하고 Spring API가 판정 근거, 관심 정책 저장, 일정과 알림을 처리합니다. 정책, 회원, 알림 상태는 JDBC로 PostgreSQL에 저장합니다.",
        height: 608,
        zones: [
            { x: 24, y: 40, width: 912, height: 160, label: "조건 입력 화면" },
            {
                x: 24,
                y: 236,
                width: 912,
                height: 328,
                label: "정책 API와 회원 기능",
            },
        ],
        nodes: [
            {
                id: "conditions",
                x: 48,
                y: 80,
                width: 224,
                height: 104,
                tag: "입력",
                title: ["조건 입력(선택)"],
                detail: ["생년월일, 자치구, 취업 상태"],
            },
            {
                id: "condition-confirmation",
                x: 384,
                y: 80,
                width: 256,
                height: 104,
                tag: "웹 화면",
                title: ["입력 내용 확인"],
                detail: ["조건 확인 요청, 회원 저장 선택"],
            },
            {
                id: "development-data",
                x: 48,
                y: 364,
                width: 224,
                height: 104,
                tag: "공개 데이터",
                title: ["정책과 검토한 질문"],
                detail: [
                    `정책 ${youthPolicyCoverage.collectedPolicies}건`,
                    `조건 질문 ${youthPolicyCoverage.questionPolicies}건`,
                ],
                kind: "external",
            },
            {
                id: "eligibility",
                x: 360,
                y: 288,
                width: 232,
                height: 104,
                tag: "Spring API",
                title: ["조건별 판정"],
                detail: ["요건 확인, 추가 확인 구분"],
                kind: "focal",
            },
            {
                id: "reminder-candidates",
                x: 360,
                y: 432,
                width: 232,
                height: 104,
                tag: "Spring API",
                title: ["일정과 알림 처리"],
                detail: ["마감과 수신 동의 확인", "예약, 취소, Outbox"],
            },
            {
                id: "result",
                x: 712,
                y: 288,
                width: 192,
                height: 104,
                tag: "웹 화면",
                title: ["판정과 근거"],
                detail: ["실제 웹 화면"],
            },
            {
                id: "reminder-view",
                x: 712,
                y: 432,
                width: 192,
                height: 104,
                tag: "회원 화면",
                title: ["관심 정책 일정과 알림"],
                detail: ["실제 웹 화면"],
            },
        ],
        edges: [
            { d: "M272 132 H384" },
            { d: "M512 184 V252 H476 V288", kind: "accent" },
            { d: "M272 392 H304 Q312 392 312 384 V348 Q312 340 320 340 H360", kind: "accent" },
            { d: "M272 440 H304 Q312 440 312 448 V476 Q312 484 320 484 H360" },
            { d: "M592 340 H712" },
            { d: "M592 484 H712" },
        ],
        note: "수집 안내와 공식 공고의 차이는 정책 상세에서 따로 안내합니다. 최종 신청 자격은 공식 안내에서 확인해야 합니다.",
    },
    // 문서 검색 화면의 RAG 흐름. 검색 결과를 먼저 보여 주고, 답변은 사용자가 요청할 때만 만든다.
    // 수치와 처리 기준은 knowledge-api/README.md의 구현 설명과 같다.
    knowledge: {
        title: "검색 증강 생성(RAG) 흐름",
        summary:
            "질문과 관련된 공개 문서 문단을 찾아 출처와 함께 보여 주고, 요청하면 그 문단만 근거로 AI 답변을 만듭니다. 실패한 단계에 따라 BM25 또는 브라우저 검색으로 폴백합니다.",
        description:
            "Elasticsearch에 문단을 색인하고 BM25와 임베딩 검색을 RRF로 결합합니다. 검색 결과는 원문 링크와 함께 표시합니다. 답변 요청 시 선택한 문단만 AI에 전달하고 근거 번호를 검증합니다. BM25 일치 문단이 없으면 AI를 호출하지 않으며, AI 오류가 나도 검색 결과는 유지합니다. 임베딩 생성 또는 유사도 검색 실패 시 BM25 결과를 유지합니다. API 미설정, 연결 실패, 404, 5xx, 시간 초과나 잘못된 응답은 브라우저 키워드 검색으로 전환하고 AI 답변은 제공하지 않습니다. 400과 429는 폴백하지 않고 오류를 안내합니다.",
        height: 776,
        zones: [
            { x: 24, y: 40, width: 912, height: 152, label: "공개 자료 색인" },
            { x: 24, y: 224, width: 912, height: 152, label: "검색" },
            { x: 24, y: 408, width: 912, height: 152, label: "브라우저 폴백(검색 결과만 제공)" },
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
        note: "공개 사이트는 API 연결 없이 브라우저 키워드 검색만 제공합니다. API 장애에는 연결 실패, 404, 5xx, 시간 초과와 잘못된 응답이 포함됩니다. 400(잘못된 요청)과 429(요청 제한)는 폴백하지 않고 안내합니다. 대표 질문 24개 모두 근거 문서가 상위 5건에 들었습니다. MRR@5는 서버 0.903(2026년 10월 30일 CI), 브라우저 0.835(2026년 11월 18일 문구 수정 후)입니다. 임베딩은 테스트용 값, AI 답변은 고정 응답으로 검증했으며 실제 모델의 답변 품질은 측정하지 않았습니다.",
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

const PortfolioFlowDiagram = ({ variant }) => {
    const viewportRef = useCenteredDiagramViewport()
    const instanceId = useId().replaceAll(":", "")
    const diagram = diagrams[variant]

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
                ref={viewportRef}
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
                                    markerEnd={`url(#${markerPrefix}-${edge.kind === "accent" ? "accent" : "default"})`}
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
