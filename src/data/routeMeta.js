import { hlsResult } from "./hlsEvidence.js"
import { projectOgImagesByRoute } from "./projectOg.js"
import { warrantOperation } from "./warrantEvidence.js"

export const siteUrl = "https://ljkportfolio.netlify.app"

export const defaultRouteMeta = {
    title: "임정규 | 풀스택 개발자",
    description:
        "풀스택 개발자 임정규의 포트폴리오입니다. 해양경찰 KICS의 전자영장 연계 기능, 결제를 연동한 서비스, 마이크로서비스로 분리한 개인 프로젝트를 소개합니다.",
    image: "/og-cover.png",
}

const routeMetaContent = {
    "/": defaultRouteMeta,
    "/projects/baton": {
        title: "BATON | 임정규 포트폴리오",
        description:
            "팀 업무와 인수인계를 관리하는 BATON. Core와 6개 마이크로서비스의 구현, 중복 처리 방지와 장애 복구 사례",
        image: "/og-cover.png",
    },
    "/projects/baton/go": {
        title: "BATON GO | 임정규 포트폴리오",
        description:
            "BATON과 ROUND의 허용된 경로에 짧은 링크를 발급하고 같은 UUID의 중복 생성을 막는 GO 마이크로서비스",
        image: "/og-cover.png",
    },
    "/projects/baton/watch": {
        title: "BATON WATCH | 임정규 포트폴리오",
        description:
            "사설망 접근을 차단하며 URL 상태를 점검하고 서버 중단 뒤 처리 기한이 지난 점검을 다시 실행하는 WATCH 마이크로서비스",
        image: "/og-cover.png",
    },
    "/projects/baton/relay": {
        title: "BATON RELAY | 임정규 포트폴리오",
        description:
            "Core 이벤트를 Discord, Slack, Webhook, AWS SQS FIFO로 전달하고, 중복 수신을 막으며 결과 미확인 건은 재전송하지 않는 RELAY 마이크로서비스",
        image: "/og-cover.png",
    },
    "/projects/baton/brief": {
        title: "BATON BRIEF | 임정규 포트폴리오",
        description:
            "Core가 확인한 담당자 공백과 업무 지연을 점검 목록과 주간 보고서에 반영하는 BRIEF 마이크로서비스",
        image: "/og-cover.png",
    },
    "/projects/baton/cal": {
        title: "BATON CAL | 임정규 포트폴리오",
        description:
            "BATON 일정과 마감을 읽기 전용 iCalendar 피드로 제공하고, 과거 버전 일정과 폐기한 구독 토큰을 차단하는 CAL 마이크로서비스",
        image: "/og-cover.png",
    },
    "/projects/baton/round": {
        title: "BATON ROUND | 임정규 포트폴리오",
        description:
            "Core 입장 토큰을 검증해 최대 6명의 WebRTC 시그널링 메시지를 전달하고 Cloudflare TURN 또는 coturn을 지원하는 ROUND 마이크로서비스",
        image: "/og-cover.png",
    },
    "/projects/e-warrant": {
        title: "전송형 전자영장 시스템 | 임정규 포트폴리오",
        description: `BEINTECH 소속으로 LG CNS 컨소시엄에 참여한 전자영장 시스템(${warrantOperation.openedOn} 개통)에서 해양경찰 KICS 연계 API와 배치, 3통신사 자료 연계 및 별정통신사 발송과 재처리를 구현한 경력 사례`,
        image: "/og-cover.png",
    },
    "/projects/happygallery": {
        title: "happyGallery | 임정규 포트폴리오",
        description:
            "결제와 환불의 중복 방지, 서버 중단 후 알림 재처리, 스마트스토어 주문과 재고 연동을 구현한 공방 주문과 예약 서비스",
        image: "/og-cover.png",
    },
    "/projects/youth-policy-mate": {
        title: "청년정책메이트 | 임정규 포트폴리오",
        description:
            "서울 청년 정책 검색, 일부 신청 조건 확인과 마감 알림을 제공하는 청년정책메이트 개발 프로젝트",
        image: "/og-cover.png",
    },
    "/projects/hope-commit": {
        title: "Hope Commit | 임정규 포트폴리오",
        description:
            "SeungIl 님의 AI 코딩 도구용 스킬 모음 Hope 6.0.0을 포크해 지정한 커밋만 리뷰하고 리뷰 항목을 실제 변경 줄에 연결한 HTML 리뷰를 생성하는 비공식 도구",
        image: "/og-cover.png",
    },
    "/projects/intent-trace": {
        title: "IntentTrace | 임정규 포트폴리오",
        description:
            "AI 코드의 변경 이유와 검증 결과를 기록하는 IntentTrace. 웹과 IDE에서 기록을 검색하고 코드 위치를 추적하는 개발 도구",
        image: "/og-cover.png",
    },
    "/projects/defense": {
        title: "차세대 군사법 정보 시스템 | 임정규 포트폴리오",
        description:
            "국방부 산하 4개 기관(군사법원, 군검찰, 군사경찰, 군교정) 연계 시스템에서 수용자 자료 검증 배치, CSRF 토큰 검증, Presigned URL 기반 대용량 파일 업로드 개발과 운영 장애 대응을 맡은 경력 사례",
        image: "/og-cover.png",
    },
    "/projects/webrtc": {
        title: "WebRTC/HLS 현장강의 보조 서비스 | 임정규 포트폴리오",
        description: `2023년 교육 프로젝트에서 WebRTC 실시간 강의와 HLS 다시보기를 구현했습니다. ${hlsResult}.`,
        image: "/og-cover.png",
    },
    "/search": {
        title: "백엔드 프로젝트 문서 검색 | 임정규",
        description: "프로젝트의 구현과 설계 문서를 검색하고 관련 문단과 원문을 확인합니다.",
        image: "/og-cover.png",
    },
    "/portfolio/print": {
        title: "인쇄용 포트폴리오 | 임정규",
        description: defaultRouteMeta.description,
        image: "/og-cover.png",
        noindex: true,
    },
    "/career/print": {
        title: "경력기술서 | 임정규",
        description: "Java와 Spring 기반 공공 SI 경력과 개인 프로젝트의 구현 및 검증 경험입니다.",
        image: "/og-cover.png",
        noindex: true,
    },
}

export const routeMeta = Object.fromEntries(
    Object.entries(routeMetaContent).map(([route, meta]) => [
        route,
        {
            ...meta,
            image: projectOgImagesByRoute[route] ?? meta.image,
            imageAlt: projectOgImagesByRoute[route]
                ? `${meta.title.split(" | ")[0]}의 핵심 처리 흐름`
                : "풀스택 개발자 임정규의 프로젝트 경험을 소개하는 포트폴리오 홈 화면",
        },
    ]),
)

export const notFoundRouteMeta = {
    title: "페이지를 찾을 수 없습니다 | 임정규 포트폴리오",
    description: "요청한 포트폴리오 페이지를 찾을 수 없습니다.",
    image: "/og-cover.png",
    noindex: true,
}

export const normalizeRoutePath = (pathname) =>
    pathname === "/" ? "/" : pathname.replace(/\/+$/, "")

export const toCanonicalUrl = (pathname) => {
    const normalizedPathname = normalizeRoutePath(pathname)
    const canonicalPathname = normalizedPathname === "/" ? "/" : `${normalizedPathname}/`

    return new URL(canonicalPathname, siteUrl).toString()
}

export const toAbsoluteUrl = (value) => new URL(value, siteUrl).toString()
