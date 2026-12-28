import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import App from "./App"

const lazyRouteLoadOptions = { timeout: 30000 }

test.each(["/", "/portfolio/print"])(
    "%s 화면은 경력과 개인 프로젝트를 두 건씩 소개한다",
    async (path) => {
        window.history.pushState({}, "", path)
        render(<App />)
        const title = path === "/" ? /DevSecOps 지향/ : /임정규/
        await screen.findByRole("heading", { name: title, level: 1 })
        if (path === "/") {
            expect(
                screen.getByRole("link", { name: "임정규 소개" }).querySelector("img"),
            ).toHaveAttribute("src", expect.stringContaining("github-profile.jpg"))
            expect(screen.getByText("Product Engineer 임정규")).toBeVisible()
            expect(screen.getByText("LG CNS 컨소시엄, 5개 기관 연계 시스템")).toBeVisible()
            expect(screen.getByText("국방부 산하 4개 기관 연계 시스템")).toBeVisible()
            expect(screen.getByText("FOR UPDATE SKIP LOCKED")).not.toBeVisible()
        }
        expect(
            screen.getByText(/^DevSecOps 지향$|개발과 운영 전 과정에 보안을 적용하는 DevSecOps/),
        ).toBeInTheDocument()
        const career = screen.getByRole("region", { name: "경력" })
        expect(within(career).getAllByRole("article")).toHaveLength(2)
        expect(within(career).getAllByRole("heading", { level: 3 })[0]).toHaveTextContent("전송형")
        const personal = screen.getByRole("region", { name: "개인 프로젝트" })
        expect(within(personal).getAllByRole("article")).toHaveLength(2)
        expect(
            screen.queryByText(/BATON|Hope Commit|IntentTrace|청년정책메이트|GitHub 기여/),
        ).not.toBeInTheDocument()
    },
)
test("메인에서 대표 프로젝트를 열고 개인 프로젝트로 돌아간다", async () => {
    window.history.pushState({}, "", "/")
    render(<App />)
    fireEvent.click(screen.getByRole("link", { name: "HappyGallery 프로젝트 상세 보기" }))
    await screen.findByRole("heading", { name: "HappyGallery", level: 1 }, lazyRouteLoadOptions)
    const previous = Element.prototype.scrollIntoView
    Element.prototype.scrollIntoView = vi.fn()
    try {
        fireEvent.click(screen.getByRole("link", { name: /← 포트폴리오/ }))
        await waitFor(() => expect(window.location.hash).toBe("#work"))
        expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
    } finally {
        if (previous) Element.prototype.scrollIntoView = previous
        else delete Element.prototype.scrollIntoView
    }
})
const canonicalRouteCases = [
    ["/projects/rag", "포트폴리오 문서 검색(RAG)", "포트폴리오 문서 검색(RAG) | 임정규 포트폴리오"],
    ["/projects/happygallery", "HappyGallery", "HappyGallery | 임정규 포트폴리오"],
    ["/projects/e-warrant", "전송형 전자영장 시스템", "전송형 전자영장 시스템 | 임정규 포트폴리오"],
    [
        "/projects/defense",
        "차세대 군사법 정보 시스템",
        "차세대 군사법 정보 시스템 | 임정규 포트폴리오",
    ],
]

test.each(canonicalRouteCases)(
    "%s 직접 진입 시 %s 상세를 열고 탐색 순서를 강제로 바꾸지 않는다",
    async (path, heading, title) => {
        window.history.pushState({}, "", path)

        render(<App />)

        const detailHeading = await screen.findByRole(
            "heading",
            { name: heading, level: 1 },
            lazyRouteLoadOptions,
        )

        expect(detailHeading).toBeInTheDocument()
        expect(detailHeading).not.toHaveFocus()
        await waitFor(() => expect(document.title).toBe(title))
    },
)

test("끝 슬래시가 붙은 상세 주소도 정식 메타데이터와 canonical을 유지한다", async () => {
    window.history.pushState({}, "", "/projects/happygallery/")

    render(<App />)

    expect(
        await screen.findByRole(
            "heading",
            { name: "HappyGallery", level: 1 },
            lazyRouteLoadOptions,
        ),
    ).toBeInTheDocument()
    await waitFor(() => expect(document.title).toBe("HappyGallery | 임정규 포트폴리오"))
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
        "content",
        "index, follow",
    )
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
        "href",
        "https://ljkportfolio.netlify.app/projects/happygallery/",
    )
    expect(document.head.querySelector('meta[property="og:url"]')).toHaveAttribute(
        "content",
        "https://ljkportfolio.netlify.app/projects/happygallery/",
    )
})

const legacyRouteCases = [
    ["/project3", "/projects/happygallery", "HappyGallery", "HappyGallery | 임정규 포트폴리오"],
    [
        "/project4",
        "/projects/defense",
        "차세대 군사법 정보 시스템",
        "차세대 군사법 정보 시스템 | 임정규 포트폴리오",
    ],
]

test.each(legacyRouteCases)(
    "%s 구주소를 %s 정식 주소로 이동한다",
    async (path, canonicalPath, heading, title) => {
        window.history.pushState({}, "", path)

        render(<App />)

        expect(
            await screen.findByRole("heading", { name: heading, level: 1 }, lazyRouteLoadOptions),
        ).toBeInTheDocument()
        await waitFor(() => expect(window.location.pathname).toBe(canonicalPath))
        expect(document.title).toBe(title)
    },
)

test("경력기술서는 별도 인쇄 경로에서 열리고 나가면 인쇄 상태를 정리한다", async () => {
    window.history.pushState({}, "", "/career/print")
    const printSpy = vi.spyOn(window, "print").mockImplementation(() => undefined)
    const { unmount } = render(<App />)

    expect(await screen.findByRole("heading", { level: 1 })).toHaveTextContent("임정규")
    await waitFor(() => expect(document.title).toBe("경력기술서 | 임정규"))
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute(
        "content",
        "noindex, nofollow",
    )
    expect(screen.getByRole("link", { name: "경력기술서 PDF 다운로드" })).toHaveAttribute(
        "download",
        "임정규_경력기술서.pdf",
    )
    await waitFor(() =>
        expect(document.documentElement).toHaveAttribute("data-print-ready", "true"),
    )
    fireEvent.click(screen.getByRole("button", { name: "인쇄" }))
    expect(printSpy).toHaveBeenCalledTimes(1)
    unmount()
    expect(document.documentElement).not.toHaveClass("career-print-mode")
    expect(document.documentElement).not.toHaveAttribute("data-print-ready")
    printSpy.mockRestore()
})

test("알 수 없는 경로는 주소를 숨기지 않고 404 안내를 제공한다", async () => {
    window.history.pushState({}, "", "/not-a-project")

    render(<App />)

    expect(await screen.findByRole("heading", { level: 1 })).toHaveTextContent(
        "페이지를 찾을 수 없습니다.",
    )
    expect(window.location.pathname).toBe("/not-a-project")
    expect(document.title).toBe("페이지를 찾을 수 없습니다 | 임정규 포트폴리오")
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
        "content",
        "noindex, nofollow",
    )
    expect(screen.getByRole("link", { name: /홈으로 돌아가기/ })).toHaveAttribute("href", "/")
})

test("끝 슬래시가 붙은 미등록 주소로 이동하면 404 제목에 포커스를 둔다", async () => {
    window.history.pushState({}, "", "/")

    render(<App />)

    await act(async () => {
        window.history.pushState({}, "", "/not-a-project/")
        window.dispatchEvent(new PopStateEvent("popstate"))
    })

    const notFoundHeading = await screen.findByRole("heading", {
        name: "페이지를 찾을 수 없습니다.",
        level: 1,
    })

    await waitFor(() => expect(notFoundHeading).toHaveFocus())
    expect(notFoundHeading).toHaveAttribute("data-route-heading", "/not-a-project")
})
