import { portfolioProfile } from "./profile.js"
import { projectOgImagesByRoute } from "./projectOg.js"
import { warrantOperation } from "./warrantEvidence.js"

export const siteUrl = "https://ljkportfolio.netlify.app"

export const defaultRouteMeta = {
    title: `${portfolioProfile.name} | ${portfolioProfile.role}`,
    description:
        "전자영장 연계로 팩스와 이메일 업무를 전자화한 경험과 HappyGallery에서 주문·예약 정책을 설계하고 개발·배포·운영한 과정을 소개합니다.",
    image: "/og-cover.png",
}

const routeMetaContent = {
    "/": defaultRouteMeta,
    "/projects/e-warrant": {
        title: "전송형 전자영장 시스템 | 임정규 포트폴리오",
        description: `BEINTECH 소속으로 LG CNS 컨소시엄에 참여한 전자영장 시스템(${warrantOperation.openedOn} 개통)에서 해양경찰 KICS 연계 API와 배치, 통신 3사 자료 연계를 구현했습니다. 별정통신사 연계 규약을 단독으로 분석하고 DB 테이블과 발송 및 회신 배치 구조를 설계했습니다. ${warrantOperation.telecom}`,
        image: "/og-cover.png",
    },
    "/projects/happygallery": {
        title: "HappyGallery | 임정규 포트폴리오",
        description:
            "공방 주문과 예약 서비스의 결제 중복 방지, 동시 예약 처리, 알림 복구와 GitHub Actions 공통화, Argo CD를 활용한 서비스별 배포와 롤백 사례입니다.",
        image: "/og-cover.png",
    },
    "/projects/defense": {
        title: "차세대 군사법 정보 시스템 | 임정규 포트폴리오",
        description:
            "국방부 산하 4개 기관(군사법원, 군검찰, 군사경찰, 군교정) 연계 시스템에서 수용자 자료 검증 배치, CSRF 토큰 검증, Presigned URL 기반 대용량 파일 업로드 개발과 운영 장애 대응을 맡은 경력 사례",
        image: "/og-cover.png",
    },
    "/projects/rag": {
        title: "포트폴리오 문서 검색(RAG) | 임정규 포트폴리오",
        description:
            "Elasticsearch와 Spring AI로 구현한 포트폴리오 문서 검색 서비스입니다. 간접 프롬프트 인젝션에 대비한 설계와 AI 답변의 인용 오류를 해결한 과정을 소개합니다.",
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
                : `${portfolioProfile.role} ${portfolioProfile.name}의 프로젝트 경험을 소개하는 포트폴리오 홈 화면`,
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
