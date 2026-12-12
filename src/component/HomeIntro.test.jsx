import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import HomeIntro from "./HomeIntro"

test("HomeIntro 영역의 공개 정보와 이동 경로를 확인한다", () => {
    render(
        <MemoryRouter>
            <HomeIntro />
        </MemoryRouter>,
    )
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("임정규")
    expect(screen.getByText(/DevSecOps/)).toBeVisible()
    expect(screen.getByText(/인프라/)).toHaveTextContent(
        /CI\/CD 파이프라인에 Trivy를 연동해 취약점 검사를 통과한 컨테이너 이미지만 자동 배포/,
    )
    expect(screen.queryByRole("figure")).toBeNull()
})
