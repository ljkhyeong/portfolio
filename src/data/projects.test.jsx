import { describe, expect, it } from "vitest"
import { caseResults, caseResultHighlights } from "./caseHighlights"
import { projectSummaries, projectSummariesById } from "./projectSummaries"
import { projectsById } from "./projects"

describe("project summary data", () => {
    it("keeps home summaries in the same order and content as detailed projects", () => {
        expect(Object.keys(projectsById)).toEqual(projectSummaries.map((project) => project.id))

        projectSummaries.forEach((summary) => {
            expect(projectsById[summary.id]).toMatchObject(summary)
            expect(projectSummariesById[summary.id]).toBe(summary)
            expect(caseResults[summary.id]).toContain(caseResultHighlights[summary.id])
            for (const problem of projectsById[summary.id].problems) {
                for (const [field, highlight] of Object.entries(problem.highlights ?? {})) {
                    expect(problem[field], `${summary.id} ${problem.number} ${field}`).toContain(
                        highlight,
                    )
                }
            }
        })
    })

    it("기술 스택에는 실제 사용 기술만 표시한다", () => {
        expect(projectsById.warrant.stack).toEqual([
            "Java 11",
            "Spring Boot 2.6",
            "Spring Batch",
            "Oracle Database",
            "WebSquare",
            "Maven",
        ])
        expect(projectsById.warrant.stack).not.toContain("Spring Retry")
        expect(projectSummariesById.happygallery.tags).toEqual([
            "Java 25",
            "Spring Boot 4.1",
            "React 19",
            "MySQL / Redis",
        ])
        expect(projectSummaries.flatMap((project) => project.tags).join(" | ")).not.toMatch(
            /SSR|Messaging|Git 객체 조회|GitHub App|Check Run/,
        )
        expect(projectSummariesById.warrant.tags).toContain("Spring Batch")
    })

    it("grounds happyGallery payment and pass refund claims in accepted ADR decisions", () => {
        const happyGallery = projectsById.happygallery
        const paymentProblem = happyGallery.problems.find((problem) => problem.number === "02")
        const passRefundProblem = happyGallery.problems.find((problem) => problem.number === "07")

        expect(paymentProblem).toMatchObject({
            constraint: expect.stringContaining("실패 이력이 사라지거나"),
            decision: expect.stringContaining("독립 트랜잭션"),
        })
        expect(passRefundProblem).toMatchObject({
            title: "이용권 가격이 바뀌어도 기존 고객의 구매 조건을 어떻게 보장할까?",
            decision: expect.stringContaining("순서대로 비관적 락"),
            boundary: expect.stringContaining("관리자 재처리"),
        })
        expect(happyGallery.featuredProblemNumbers).not.toContain("07")
        expect(happyGallery.featuredProblemNumbers).toEqual([
            "02",
            "04",
            "03",
            "05",
            "20",
            "21",
            "19",
        ])
        expect(happyGallery.documents).toEqual(
            expect.arrayContaining([
                expect.objectContaining({ label: "결제 승인 실패 이력과 중복 처리 방지" }),
                expect.objectContaining({ label: "이용권 사용, 취소 및 환불 정책" }),
            ]),
        )
        expect(happyGallery.screenshots.map(({ width, height }) => `${width}x${height}`)).toEqual([
            "1440x960",
            "1440x960",
            "1440x1500",
            "1440x960",
            "1440x1200",
        ])
    })

    it("describes defense integration, security, and legacy incident response without placeholder terms", () => {
        const defense = projectsById.defense
        const securityProblem = defense.problems.find((problem) => problem.number === "02")
        const uploadProblem = defense.problems.find((problem) => problem.number === "03")
        const experience = defense.implementations[0]
        const publicCopy = JSON.stringify(defense)

        expect(defense.systemTitle).toBe("수용자 인적정보 및 영장정보 연계 배치 흐름")
        expect(defense.oneLine).toContain("CSRF 토큰 검증")
        expect(securityProblem.decision).toContain("WebSquare 공통 요청")
        expect(securityProblem.decision).toContain("필터에서 차단")
        expect(uploadProblem.decision).toContain("업로드 권한과 파일 정보를 검증")
        expect(uploadProblem.decision).toContain("Presigned URL")
        expect(uploadProblem.decision).toContain("파일 저장 시스템으로 직접 전송")
        expect(defense.problems.some((problem) => problem.number === "04")).toBe(false)
        expect(defense.implementationSectionTitle).toBe("운영 경험")
        expect(experience.description).toContain("중단된 배치를 복구했습니다")
        expect(experience.detail).toContain("Jenkins 배치 이력과 JEUS 로그, Tibero 데이터")
        expect(publicCopy).not.toContain("기관 A")
        expect(publicCopy).not.toContain("기관 B")
        expect(publicCopy).not.toContain("기관 C")
        expect(publicCopy).not.toContain("배치 3종")
        expect(publicCopy).not.toContain("log → DB → batch")
        expect(publicCopy).not.toContain("WebSquare 보안 연동")
        expect(publicCopy).not.toContain("Apache Tika")
    })

    it("uses reader-facing terms and explains every implementation or verification claim", () => {
        const publicCopy = JSON.stringify(projectsById)
        expect(publicCopy).not.toMatch(/\blease\b/i)
        expect(publicCopy).not.toContain("processingToken")
        expect(publicCopy).not.toContain("AFTER_COMMIT")
        expect(publicCopy).not.toContain("Fake PG")
        expect(publicCopy).not.toContain("테스트 스위트")
        // 검증 내용은 문제 해결 항목의 확인 결과와 제약에 두고, 같은 내용을 별도 근거 목록으로 반복하지 않는다.
        Object.values(projectsById).forEach((project) => {
            expect(project, project.id).not.toHaveProperty("proofs")
            project.problems.forEach((problem) => {
                expect(problem.validation, `${project.id} ${problem.number}`).toEqual(
                    expect.any(String),
                )
                expect(problem.boundary, `${project.id} ${problem.number}`).toEqual(
                    expect.any(String),
                )
            })
        })
    })
})
