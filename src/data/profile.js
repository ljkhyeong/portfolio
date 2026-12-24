export const portfolioProfile = {
    name: "임정규",
    role: "Product Engineer",
    location: "서울",
    email: "jolri24@naver.com",
    phone: "010 3972 6284",
    phoneHref: "+821039726284",
    github: "https://github.com/ljkhyeong",
}

export const education = {
    period: "2023.05 — 2023.11",
    organization: "카카오 클라우드 스쿨 개발자 과정 3기",
    summary: "팀 프로젝트로 WebRTC/HLS 현장강의 보조 서비스를 만들었습니다.",
}

export const careers = [
    {
        id: "beintech",
        period: "2024.06 — 현재",
        organization: "BEINTECH",
        position: "백엔드 개발자",
        projectIds: ["warrant", "defense"],
    },
]

export const personalActivities = [
    {
        id: "lns-http-study",
        title: "HTTP 완벽 가이드",
        summary: "장마다 발표하고 Q&A를 정리했습니다.",
        links: [
            {
                label: "LnS 발표 및 Q&A 기록",
                href: "https://www.notion.so/LnS-Learn-Share-b3782d6639408242904501146ebbdfdf",
            },
        ],
    },
    {
        id: "effective-java-study",
        title: "Effective Java",
        summary: "아이템별로 공부한 내용을 기록했습니다.",
        links: [
            {
                label: "Effective Java 학습 기록",
                href: "https://www.notion.so/2bb82d6639408021aa64da7cb536ab64",
            },
        ],
    },
    {
        id: "object-study",
        title: "오브젝트",
        summary: "발표 자료를 작성하고 객체지향 설계에 대해 발표와 문답을 진행했습니다.",
        links: [
            {
                label: "오브젝트 발표 및 학습 기록",
                href: "https://lavender-pruner-776.notion.site/39982d6639408077bff7c8aba599e28b",
            },
        ],
    },
]

export const formatPeriod = (period) => period.replace(/(\d{4}\.\d{2})\.\d{2}/g, "$1")
