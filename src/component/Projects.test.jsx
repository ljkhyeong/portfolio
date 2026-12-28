import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import Projects from "./Projects"

test("Projects 영역의 공개 정보와 이동 경로를 확인한다", () => {
    render(
        <MemoryRouter>
            <Projects />
        </MemoryRouter>,
    )
    expect(screen.getAllByRole("article")).toHaveLength(2)
    expect(screen.getByText("HappyGallery")).toHaveAttribute("href", "/projects/happygallery")
    expect(screen.getByText("포트폴리오 문서 검색(RAG)")).toHaveAttribute("href", "/projects/rag")
    const example = screen.getByRole("link", { name: /이 질문으로 검색/ })
    expect(new URL(example.href).searchParams.get("q")).toBe(
        "결제와 환불 중복 처리를 어떻게 막았나요?",
    )
    expect(screen.getByRole("img")).toHaveAttribute("srcset")
    expect(screen.queryByText(/모의 결제사/)).toBeNull()
    expect(screen.getByRole("link", { name: /HappyGallery GitHub/ })).toHaveAttribute(
        "href",
        "https://github.com/ljkhyeong/happyGallery",
    )
    expect(screen.getByRole("link", { name: /Link/ })).toHaveAttribute(
        "href",
        "https://happy-gallery.com",
    )
})
