import { render, screen } from "@testing-library/react"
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
    const diagram = screen.getByRole("link", { name: /HappyGallery CI/ })
    expect(diagram).toHaveAttribute("href", "/projects/happygallery#project-delivery")
    for (const label of [
        "이미지 빌드",
        "GitHub Actions",
        "시큐어 개발",
        "IDOR 방지 · CSRF 검증",
        "자동 배포",
        "Argo CD",
        "취약점 폴링 및 자동 PR",
        "Renovate / Trivy",
    ])
        expect(screen.getByText(label)).toBeVisible()
    expect(screen.getByRole("link", { name: "프로젝트 보기" })).toHaveAttribute("href", "#career")
    expect(screen.getByRole("link", { name: "연락하기" })).toHaveAttribute("href", "#contact")
    expect(screen.getByRole("img", { name: /HappyGallery/ })).toBeVisible()
})
