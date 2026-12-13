import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import HomeIntro from "./HomeIntro"

test("HomeIntro 영역의 공개 정보와 이동 경로를 확인한다", () => {
    render(
        <MemoryRouter>
            <HomeIntro />
        </MemoryRouter>,
    )
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("보안을 설계합니다.")
    expect(screen.getByText(/풀스택 개발자 임정규/)).toBeVisible()
    expect(screen.getByText(/DevSecOps/)).toBeVisible()
    expect(screen.getByText(/인프라/)).toHaveTextContent(
        /CI\/CD 파이프라인에 Trivy를 연동해 취약점 검사를 통과한 컨테이너 이미지만 자동 배포/,
    )
    expect(screen.getByRole("link", { name: "프로젝트 보기" })).toHaveAttribute("href", "#career")
    expect(screen.getByRole("link", { name: "연락하기" })).toHaveAttribute("href", "#contact")
    expect(screen.getByRole("img", { name: /HappyGallery/ })).toBeVisible()
})
