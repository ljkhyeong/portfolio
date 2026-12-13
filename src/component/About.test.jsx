import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import About from "./About"

test("About 영역의 공개 정보와 이동 경로를 확인한다", () => {
    render(
        <MemoryRouter>
            <About />
        </MemoryRouter>,
    )
    const education = screen.getByRole("region", { name: "교육" })
    const study = screen.getByRole("region", { name: "스터디" })
    expect(education).toHaveTextContent("WebRTC")
    expect(study).toHaveTextContent("Effective Java")
    expect(study).not.toHaveTextContent("WebRTC")
    expect(screen.getByText(/WebRTC/)).toBeVisible()
    expect(screen.getAllByRole("link")).toHaveLength(3)
    expect(screen.getByText(/Spring Boot/)).toBeVisible()
    expect(screen.queryByRole("img")).toBeNull()
})
