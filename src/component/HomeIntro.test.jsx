import { fireEvent, render, screen, within } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import HomeIntro from "./HomeIntro"

test("HomeIntro 영역의 공개 정보와 이동 경로를 확인한다", () => {
    render(
        <MemoryRouter>
            <HomeIntro />
        </MemoryRouter>,
    )
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("DevSecOps 지향 개발자")
    expect(screen.getByText(/풀스택 개발자 임정규/)).toBeVisible()
    expect(screen.getByText(/DevSecOps/)).toBeVisible()
    expect(screen.getByRole("link", { name: /HappyGallery 구현/ })).toHaveAttribute(
        "href",
        "/projects/happygallery?case=02#project-problems",
    )
    for (const [label, route] of [
        [/두 서버/, "e-warrant?case=04"],
        [/기관마다/, "defense?case=01"],
    ]) {
        const row = screen.getByText(label, { selector: "strong" }).closest("details")
        fireEvent.click(row.querySelector("summary"))
        expect(row.open).toBe(true)
        expect(within(row).getByRole("link")).toHaveAttribute(
            "href",
            "/projects/" + route + "#project-problems",
        )
    }
    fireEvent.click(screen.getByText(/개발부터 배포까지/))
    const diagram = screen.getByRole("link", { name: /HappyGallery CI/ })
    expect(diagram).toHaveAttribute("href", "/projects/happygallery#project-delivery")
    for (const label of [
        "이미지 빌드",
        "GitHub Actions",
        "시큐어 개발",
        "IDOR 방지 · CSRF 검증 등",
        "자동 배포",
        "Argo CD",
        "취약점 폴링 및 자동 PR",
        "Renovate / Trivy",
    ])
        expect(within(diagram).getByText(label)).toBeVisible()
    expect(screen.getByRole("link", { name: "프로젝트 보기" })).toHaveAttribute("href", "#career")
    expect(screen.queryByRole("link", { name: "연락하기" })).not.toBeInTheDocument()
    expect(screen.getByRole("img", { name: /HappyGallery/ })).toBeVisible()
})
