import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import Projects from "./Projects"

test("Projects 영역의 공개 정보와 이동 경로를 확인한다", () => {
    render(
        <MemoryRouter>
            <Projects />
        </MemoryRouter>,
    )
    expect(screen.getAllByRole("article")).toHaveLength(1)
    expect(screen.getByText("HappyGallery")).toHaveAttribute("href", "/projects/happygallery")
    expect(screen.getByRole("img")).toHaveAttribute("srcset")
    expect(screen.getByText(/모의 결제사/)).toBeVisible()
    expect(screen.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
        "href",
        "https://github.com/ljkhyeong/happyGallery",
    )
    expect(screen.getByRole("link", { name: /서비스 보기/ })).toHaveAttribute(
        "href",
        "https://happy-gallery.com",
    )
})
