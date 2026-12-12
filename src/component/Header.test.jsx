import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import Header from "./Header"

test("Header 영역의 공개 정보와 이동 경로를 확인한다", () => {
    render(
        <MemoryRouter>
            <Header />
        </MemoryRouter>,
    )
    expect(screen.getByText("문서 검색")).toHaveAttribute("href", "/search")
    expect(screen.getByText("경력")).toHaveAttribute("href", "#career")
    expect(screen.getByText("HappyGallery")).toHaveAttribute("href", "#work")
    for (const link of screen.getAllByText(/PDF/)) expect(link).toHaveAttribute("download")
})
