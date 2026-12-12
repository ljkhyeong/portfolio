import { describe, expect, test } from "vitest"
import { projectOgCards } from "./projectOg"
import { routeMeta } from "./routeMeta"

describe("프로젝트 공유 이미지", () => {
    test("모든 상세 경로에 서로 다른 이미지와 설명을 지정한다", () => {
        const routes = Object.keys(routeMeta).filter((route) => route.startsWith("/projects/"))
        expect(projectOgCards.map((card) => card.route).sort()).toEqual(routes.sort())
        expect(new Set(projectOgCards.map((card) => card.image)).size).toBe(routes.length)
        for (const card of projectOgCards) {
            expect(routeMeta[card.route].image).toBe(card.image)
            expect(routeMeta[card.route].imageAlt).toContain("핵심 처리 흐름")
        }
    })

    test("홈에는 기본 공유 이미지를 사용한다", () => {
        expect(routeMeta["/"].image).toBe("/og-cover.png")
    })
})
