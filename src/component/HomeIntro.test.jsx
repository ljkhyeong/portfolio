import { fireEvent, render, screen, within } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import HomeIntro from "./HomeIntro"

test("HomeIntro 영역의 공개 정보와 이동 경로를 확인한다", () => {
    render(
        <MemoryRouter>
            <HomeIntro />
        </MemoryRouter>,
    )
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("DevSecOps 지향")
    expect(screen.getByText(/Product Engineer 임정규/)).toBeVisible()
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/^DevSecOps 지향$/)
    const rows = document.querySelectorAll(".case-question")
    expect(rows).toHaveLength(3)
    expect(rows[0].open).toBe(true)
    expect(within(rows[0]).getByRole("link", { name: /OpenAPI · Orval/ })).toHaveAttribute(
        "href",
        "/projects/happygallery?case=19#project-problems",
    )
    expect(screen.queryByText("군사법")).toBeNull()
    const groups = [
        [
            "프론트엔드",
            ["?case=19#project-problems", "?case=08#project-problems", "?case=17#project-problems"],
        ],
        [
            "백엔드",
            [
                "?case=04#project-problems",
                "?case=02#project-problems",
                "?case=03#project-problems",
                "/projects/e-warrant?case=04#project-problems",
                "?case=20#project-problems",
                "?case=21#project-problems",
            ],
        ],
        [
            "DevSecOps",
            [
                "#project-delivery",
                "/projects/rag#project-delivery",
                "?case=06#project-problems",
                "#project-updates",
                "#project-compatibility",
            ],
        ],
    ]
    groups.forEach(([topic, targets], index) => {
        const row = rows[index]
        expect(row.querySelector("summary")).toHaveTextContent(topic)
        if (index) fireEvent.click(row.querySelector("summary"))
        const links = within(row).getAllByRole("link")
        expect(links).toHaveLength(targets.length)
        targets.forEach((target, i) => {
            expect(links[i]).toBeVisible()
            expect(links[i]).toHaveAttribute(
                "href",
                target.startsWith("/") ? target : "/projects/happygallery" + target,
            )
        })
    })
    expect(screen.getByRole("link", { name: "프로젝트 보기" })).toHaveAttribute("href", "#career")
    expect(screen.queryByRole("link", { name: "연락하기" })).not.toBeInTheDocument()
})
