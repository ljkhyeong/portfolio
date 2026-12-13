const stages = [
    {
        title: "시큐어 개발",
        tool: "IDOR 방지 · CSRF 검증 등",
        mark: "M-20-6H20V24H-20ZM-12-6V-15A12 12 0 0 1 12-15V-6M0 5v8",
    },
    {
        title: "이미지 빌드",
        tool: "GitHub Actions",
        mark: "M-16-16l-20 16 20 16M16-16l20 16-20 16M6-24-6 24",
    },
    {
        title: "취약점 폴링 및 자동 PR",
        accent: true,
        tool: "Renovate / Trivy",
        mark: "M0-30Q12-21 28-20V-4Q28 18 0 32Q-28 18-28-4V-20Q-12-21 0-30ZM-12 0l9 9 16-17",
    },
    {
        title: "자동 배포",
        tool: "Argo CD",
        mark: "M-26-24H26V-5H-26ZM-26 5H26V24H-26ZM-16-14h2M-16 14h2",
    },
]

const DeliveryStack = () => (
    <svg
        className="delivery-stack"
        viewBox="0 0 636 564"
        role="img"
        aria-labelledby="delivery-title delivery-desc"
    >
        <title id="delivery-title">HappyGallery 배포 파이프라인</title>
        <desc id="delivery-desc">
            주문 소유권을 검증해 IDOR를 방지합니다. Renovate는 의존성 업데이트 PR을 생성합니다.
            GitHub Actions에서 빌드한 이미지를 Trivy로 검사하고 필수 검사를 통과하면 Argo CD로
            배포합니다.
        </desc>
        <defs>
            <linearGradient id="plate" x2="1" y2="1">
                <stop stopColor="#fff" />
                <stop offset=".55" stopColor="#f7fffd" />
                <stop offset="1" stopColor="#bcded6" />
            </linearGradient>
            <linearGradient id="glass">
                <stop stopColor="#adcac3" />
                <stop offset=".46" stopColor="#e7f8f4" />
                <stop offset=".54" stopColor="#a9c8c1" />
                <stop offset="1" stopColor="#729990" />
            </linearGradient>
            <linearGradient id="green" x2=".8" y2="1">
                <stop stopColor="#53dfb5" />
                <stop offset=".65" stopColor="#07916d" />
                <stop offset="1" stopColor="#006148" />
            </linearGradient>
            <linearGradient id="edge">
                <stop stopColor="#00775e" />
                <stop offset=".47" stopColor="#0cac83" />
                <stop offset=".55" stopColor="#02533e" />
                <stop offset="1" stopColor="#003d32" />
            </linearGradient>
            <path
                id="tile"
                d="M-150-9L-18-79Q0-88 18-79L150-9Q166 0 150 9L18 79Q0 88-18 79L-150 9Q-166 0-150-9Z"
            />
            <filter id="stack-shadow" x="-50%" y="-80%" width="200%" height="300%">
                <feGaussianBlur stdDeviation="13" />
            </filter>
        </defs>
        <g transform="translate(187 96)">
            <g fill="none" stroke="#76af9f" strokeWidth="1.2">
                <use href="#tile" transform="translate(0 363) scale(1.17)" strokeDasharray="4 5" />
                <path strokeDasharray="5 5" d="M-148 0v354M148 0v354M0 75v345" />
            </g>
            {stages
                .map(({ title, tool, mark, accent: scan }, index) => {
                    return (
                        <g key={tool} transform={`translate(0 ${index * 112})`}>
                            <use
                                href="#tile"
                                y="34"
                                fill="#00513e"
                                opacity=".21"
                                filter="url(#stack-shadow)"
                            />
                            <path
                                d="M-158 0H158V17Q158 22 150 26L18 96Q0 105-18 96L-150 26Q-158 22-158 17Z"
                                fill={scan ? "url(#edge)" : "url(#glass)"}
                            />
                            <use
                                href="#tile"
                                fill={scan ? "url(#green)" : "url(#plate)"}
                                stroke={scan ? "#85ffda" : "#8fbab1"}
                            />
                            <use
                                href="#tile"
                                transform="scale(.92)"
                                fill="none"
                                stroke={scan ? "#91fada" : "#bcdad3"}
                                opacity=".78"
                            />
                            <path
                                d={mark}
                                fill="none"
                                stroke={scan ? "white" : "#125b50"}
                                strokeWidth="5"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                transform={
                                    index
                                        ? "matrix(1.07 .54 -1.07 .54 0 20)"
                                        : "matrix(1.19 .59 -1.19 .59 0 0)"
                                }
                            />
                            <g
                                transform="matrix(1 .53 0 1 -129 26)"
                                fill={scan ? "#bcffeb" : "#0b8067"}
                            >
                                <circle r="2.6" />
                                <circle cx="10" r="2.6" />
                                <circle cx="20" r="2.6" />
                            </g>
                            <path d="M116 0l33-32h26" stroke="#49897b" fill="none" />
                            <circle cx="116" r="4" stroke="#fff" fill="#08795f" />
                            <text x="188" y="-36" fontSize="25" fontWeight="700" fill="var(--ink)">
                                {title}
                            </text>
                            <text x="188" y="-6" fontSize="22" fill="var(--muted)">
                                {tool}
                            </text>
                        </g>
                    )
                })
                .reverse()}
        </g>
    </svg>
)
export default DeliveryStack
