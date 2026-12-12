import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import PortfolioNavigation from "./PortfolioNavigation"

test("PortfolioNavigation 영역의 공개 정보와 이동 경로를 확인한다", () => {
    render(
        <MemoryRouter>
            <PortfolioNavigation />
        </MemoryRouter>,
    )
    expect(screen.getByRole("link", { name: "임정규 포트폴리오 홈" })).toHaveAttribute("href", "/")
})
