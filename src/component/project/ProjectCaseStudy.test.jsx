import { fireEvent, render, screen, within } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import { caseResults, caseResultHighlights } from "../../data/caseHighlights"
import { projectsById } from "../../data/projects"
import { formatPeriod } from "../../data/profile"
import ProjectCaseStudy from "./ProjectCaseStudy"

const renderWithRouter = (component) =>
    render(<MemoryRouter initialEntries={["/"]}>{component}</MemoryRouter>)

test.each(["happygallery", "warrant", "rag"])(
    "%s 상세는 담당과 확인 결과를 소개하고 대표 화면 다음에 문제 해결을 보여준다",
    (projectId) => {
        renderWithRouter(<ProjectCaseStudy projectId={projectId} />)

        const hero = screen.getByRole("heading", { level: 1 }).closest("header")
        expect(within(hero).getByText(formatPeriod(projectsById[projectId].period))).toBeVisible()
        expect(within(hero).getByText(projectsById[projectId].role)).toBeVisible()
        expect(screen.getByRole("region", { name: "확인한 범위" })).toHaveTextContent(
            caseResults[projectId],
        )
        expect(screen.queryByLabelText("프로젝트 핵심 요약")).not.toBeInTheDocument()
        expect(
            screen
                .getByRole("region", { name: "확인한 범위" })
                .querySelector("strong.project-impact"),
        ).toHaveTextContent(caseResultHighlights[projectId])
        const problems = document.getElementById("project-problems")
        const system = document.getElementById("project-system")
        expect(within(problems).getAllByRole("article").length).toBeGreaterThan(0)
        expect(problems.querySelector("strong.project-impact")).not.toBeNull()
        expect(
            system.compareDocumentPosition(problems) & Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy()
        expect(screen.getByRole("main")).toHaveClass("case-showcase")
        const navigation = screen.getByRole("navigation", { name: "프로젝트 상세 탐색" })
        const brand = within(navigation).getByRole("link", {
            name: "임정규 포트폴리오 홈",
        })

        expect(brand).toHaveAttribute("href", "/")
        expect(screen.getByRole("link", { name: "이 프로젝트 문서 검색" })).toHaveAttribute(
            "href",
            `/search?project=${projectId}`,
        )
    },
)

test("문서 검색의 CI/CD 링크는 검색 흐름과 별도로 배포 도식을 가리킨다", () => {
    renderWithRouter(<ProjectCaseStudy projectId="rag" />)
    const pipeline = screen.getByRole("region", { name: "CI/CD 파이프라인" })
    expect(screen.getByRole("link", { name: "CI/CD" })).toHaveAttribute("href", `#${pipeline.id}`)
    const diagram = within(pipeline).getByRole("img", { name: /검색 엔진 변경/ })
    expect(diagram).toHaveTextContent("운영 버전 PR")
    expect(pipeline).not.toHaveTextContent("백업 예약")
})

test("HappyGallery는 최신 결제 및 스마트스토어 화면과 공개 근거를 연결한다", () => {
    renderWithRouter(<ProjectCaseStudy projectId="happygallery" />)

    const project = projectsById.happygallery
    const evidenceLinks = screen.getByRole("list", { name: "프로젝트 자료 바로가기" })

    expect(
        screen.getByText(/운영자는 자사몰과 스마트스토어의 주문과 재고를 한곳에서 관리합니다/),
    ).toBeInTheDocument()
    expect(screen.queryByText("주요 구현 및 해결")).not.toBeInTheDocument()
    expect(screen.getByText(project.role)).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "대표 문서" })).toBeInTheDocument()
    expect(screen.queryByText(/^결제 응답 누락,/)).not.toBeInTheDocument()
    expect(
        within(evidenceLinks).getByRole("link", { name: "Link 새 창에서 보기" }),
    ).toHaveAttribute("href", "https://happy-gallery.com")
    expect(evidenceLinks).toHaveTextContent("대표 문서")
    expect(screen.getByRole("heading", { name: "대표 화면" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "대표 화면" })).toHaveAttribute(
        "href",
        "#project-system",
    )

    // 문제 해결 사례와 짝지은 화면(결제수단, 스마트스토어 대사)은 그 사례 옆에만 두고 묶음에서 뺀다.
    const gallery = screen.getByRole("group", { name: "HappyGallery 대표 화면" })
    const pairedIds = project.problems
        .filter(({ number }) => project.featuredProblemNumbers.includes(number))
        .map((problem) => problem.screenshotId)
        .filter(Boolean)
    const galleryScreenshots = project.screenshots.filter(
        (screenshot) => !pairedIds.includes(screenshot.id),
    )
    const zoomButtons = within(gallery).getAllByRole("button")

    expect(pairedIds).toEqual(["cart"])
    expect(zoomButtons).toHaveLength(galleryScreenshots.length)
    galleryScreenshots.forEach((screenshot) => {
        expect(
            within(gallery).getByRole("button", {
                name: `HappyGallery ${screenshot.label} 화면 확대해서 보기`,
            }),
        ).toBeInTheDocument()
        expect(within(gallery).getByRole("img", { name: screenshot.alt })).toHaveAttribute(
            "src",
            expect.stringContaining(screenshot.src),
        )
    })

    const paymentCase = screen.getByRole("article", {
        name: "결제 및 환불 재요청의 중복 처리 방지",
    })
    const paymentTrigger = within(paymentCase).getByRole("button", {
        name: "HappyGallery 선택 구매와 결제수단 화면 확대해서 보기",
    })
    expect(within(paymentCase).getByRole("list", { name: /처리 순서/ })).toBeInTheDocument()
    fireEvent.click(paymentTrigger)

    const dialog = screen.getByRole("dialog", { name: "선택 구매와 결제수단" })
    expect(
        within(dialog).getByRole("img", { name: project.screenshots[4].alt }),
    ).toBeInTheDocument()
    expect(within(dialog).getByText(/5 \/ 5/)).toBeInTheDocument()

    fireEvent.click(within(dialog).getByRole("button", { name: "확대 화면 닫기" }))
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(paymentTrigger).toHaveFocus()

    const documents = document.getElementById("project-documents")
    // 대표 문서는 앞의 4건만 펼치고 나머지는 접어 둔다.

    const [documentLinks, restDocumentLinks] = within(documents).getAllByRole("list")
    expect(within(documentLinks).getAllByRole("listitem")).toHaveLength(4)
    expect(within(restDocumentLinks).getAllByRole("listitem")).toHaveLength(
        project.documents.length - 4,
    )
    expect(restDocumentLinks.closest("details")).not.toHaveAttribute("open")
    expect(restDocumentLinks.closest("details")).toHaveTextContent(
        `나머지 ${project.documents.length - 4}건 보기`,
    )
    const pipeline = screen.getByRole("region", { name: "CI/CD 파이프라인" })
    const diagram = within(pipeline).getByRole("img", { name: /Argo CD/ })
    expect(diagram).toHaveTextContent("gitops-production 후보")
    expect(diagram).toHaveTextContent("배포 PR 검토 후 병합")
    expect(diagram).toHaveTextContent("버전 PR 자동 병합")
    expect(diagram).toHaveTextContent("앱 빌드와 이미지 게시 생략")
    expect(diagram).toHaveTextContent("앱 롤백 시에도 main 유지")
    expect(diagram).toHaveTextContent("Recreate")
    expect(diagram).toHaveTextContent("Gradle · npm 캐시")
    expect(diagram).toHaveTextContent("레이어 캐시 재사용")
    expect(pipeline).toHaveTextContent("GitHub Actions Cache")
    expect(pipeline).toHaveTextContent("Playwright")
    expect(within(pipeline).getByRole("link", { name: /npm ci/ })).toHaveAttribute(
        "href",
        project.delivery.cacheRun,
    )
    expect(diagram).toHaveTextContent("CycloneDX SBOM")
    expect(pipeline).toHaveTextContent("테스트 DB")
    expect(pipeline).toHaveTextContent("Dependency Review")
    expect(pipeline).toHaveTextContent("Trivy")
    expect(pipeline).not.toHaveTextContent(/IDOR|CSRF|Rate Limiting|Circuit Breaker/)
    const solutions = screen.getByRole("region", { name: "문제와 해결 방법" })
    for (const term of [
        "비관적 락",
        "PESSIMISTIC_WRITE",
        "OpenAPI와 Orval",
        "verifyOpenApi",
        "npm run api:check",
        "IDOR 방지",
        "CSRF 검증",
        "Rate Limiting",
        "Circuit Breaker",
    ])
        expect(solutions).toHaveTextContent(term)
    expect(pipeline).toHaveTextContent("Renovate")
    expect(pipeline).toHaveTextContent("GitHub Actions")
    expect(pipeline).toHaveTextContent("다시 빌드하지 않고")

    expect(pipeline).toHaveTextContent("Flyway")
    expect(screen.getByRole("region", { name: "운영 경험" })).toHaveTextContent("배포 잠금")
    expect(screen.getByRole("region", { name: "포트와 어댑터 구조" })).toHaveTextContent(
        "출력 포트",
    )
    expect(
        within(documentLinks)
            .getAllByRole("link")
            .map((link) => link.getAttribute("href")),
    ).toEqual(project.documents.slice(0, 4).map((doc) => doc.href))
    const firstDocument = project.documents[0]
    const documentLink = within(documents).getByRole("link", {
        name: `${firstDocument.label} 대표 문서 새 창에서 보기`,
    })
    const documentType = within(documentLink.closest("li")).getByText(firstDocument.type)
    expect(documentLink).toHaveTextContent(firstDocument.label)
    expect(documentLink).not.toHaveTextContent(firstDocument.type)
    expect(
        documentLink.compareDocumentPosition(documentType) & Node.DOCUMENT_POSITION_PRECEDING,
    ).toBeTruthy()
})

test("전자영장 상세는 BEINTECH 소속 LG CNS 컨소시엄의 연계 흐름과 기술 판단을 보여준다", () => {
    renderWithRouter(<ProjectCaseStudy projectId="warrant" />)

    expect(screen.getByText("5개 기관 연계 시스템")).toBeInTheDocument()
    const implementations = screen.getByRole("region", { name: "담당 구현" })
    expect(
        within(implementations).getByRole("heading", { name: "통신 3사 자료 송수신" }),
    ).toBeVisible()
    expect(
        within(implementations).getByRole("heading", {
            name: "별정통신사 요청 발송과 회신 처리 분리",
        }),
    ).toBeVisible()
    expect(implementations).toHaveTextContent("별정통신사 연계 규약을 단독으로 분석")
    expect(implementations).toHaveTextContent("요청과 회신을 저장할 DB 테이블")
    expect(implementations).toHaveTextContent(
        "연계 시스템은 요청 발송을, 배치 시스템은 회신 수신과 DB 반영",
    )
    expect(implementations).toHaveTextContent("회신 배치 담당 개발자에게는 SFTP")
    expect(implementations).toHaveTextContent("Git 사용법과 코드 컨벤션을 교육")
    expect(implementations.querySelector("dl")).toBeNull()
    expect(document.getElementById("project-problems")).not.toHaveTextContent(
        "통신 3사 자료 송수신",
    )
    expect(document.getElementById("project-problems")).not.toHaveTextContent(
        "별정통신사 요청 발송과 회신 처리 분리",
    )

    expect(screen.getByText(/법무부, 공수처, 검찰, 경찰, 해양경찰/)).toBeInTheDocument()
    expect(screen.queryByText("프로젝트 이동")).not.toBeInTheDocument()
    expect(
        screen.getByRole("heading", { name: "전송형 전자영장 시스템", level: 1 }),
    ).toBeInTheDocument()
    expect(
        screen.getByRole("heading", { name: "해양경찰 KICS와 기관 간 자료 연계 흐름" }),
    ).toBeInTheDocument()
    const integrationDiagram = screen.getByRole("img", {
        name: /해양경찰 KICS와 기관 간 자료 연계 흐름.*KICS 서버와 분리된 해양경찰 연계 서버가 전자영장 시스템으로.*5개 기관과 피집행기관을 연결/,
    })

    expect(integrationDiagram).toBeInTheDocument()
    expect(integrationDiagram.querySelectorAll(".editorial-diagram__zone")).toHaveLength(3)
    expect(
        integrationDiagram.querySelectorAll(
            ".warrant-integration__nodes > .editorial-diagram__node",
        ),
    ).toHaveLength(5)
    // 맡은 부분은 해양경찰 연계 서버 쪽이다. 5개 기관 연계 시스템인 전자영장 시스템을 강조 노드로 그리지 않는다.
    const focalNode = integrationDiagram.querySelector(".editorial-diagram__node--focal")
    expect(focalNode).toHaveTextContent("해양경찰")
    expect(focalNode).toHaveTextContent("연계 서버")
    expect(focalNode).not.toHaveTextContent("5개 기관")
    expect(focalNode).not.toHaveTextContent("포털")
    expect(
        screen.getByRole("heading", {
            name: "해양경찰 KICS와 전자영장 시스템",
            level: 3,
        }),
    ).toBeInTheDocument()
    expect(integrationDiagram.querySelector(".warrant-integration__nodes")).toBeInTheDocument()
    expect(
        screen.getByRole("region", { name: "전자영장 기관 연계 흐름 가로 스크롤 영역" }),
    ).toHaveAttribute("tabindex", "0")
    expect(screen.getByText("BEINTECH / LG CNS 컨소시엄 공공 SI")).toBeInTheDocument()
    expect(
        screen.getByRole("heading", {
            name: "이중화 서버의 작업 선점과 중단 작업 재처리",
        }),
    ).toBeInTheDocument()
    expect(screen.getByText("KICS 서버")).toBeInTheDocument()
    // 금융기관과 통신사는 포털이 연결하는 피집행기관이다.
    const institutionTags = integrationDiagram.querySelectorAll(
        ".editorial-diagram__node--external .editorial-diagram__tag",
    )
    expect([...institutionTags].map((tag) => tag.textContent.trim())).toEqual([
        "피집행기관",
        "피집행기관",
    ])
    expect(screen.getByText("KICS 행정망")).toBeInTheDocument()
    expect(screen.getByText("인터넷망")).toBeInTheDocument()
    expect(
        screen.getByRole("list", { name: "전송형 전자영장 시스템 기술 스택" }),
    ).toHaveTextContent("Oracle Database")
    expect(screen.getByText(/KICS 요청과 기관 제출 자료가 분리된 망 사이/)).toBeInTheDocument()
    expect(screen.getByText(projectsById.warrant.role)).toBeInTheDocument()
    expect(screen.queryByText(projectsById.warrant.oneLine)).not.toBeInTheDocument()
    expect(screen.getAllByText(/FOR UPDATE SKIP LOCKED/).length).toBeGreaterThan(0)
    expect(screen.getByText(/외부 API는 트랜잭션 밖에서 호출/)).toBeInTheDocument()
    expect(screen.queryByText(/다중 서버에서는 분산 잠금이 필요/)).not.toBeInTheDocument()
    expect(screen.queryByText("군교정 업무")).not.toBeInTheDocument()
    expect(screen.queryByRole("heading", { name: "대표 문서" })).not.toBeInTheDocument()
})

test("군사법 상세는 군사법원, 군검찰 및 군사경찰의 데이터 연계와 레거시 환경의 보안 및 장애 대응을 구체적으로 보여준다", () => {
    renderWithRouter(<ProjectCaseStudy projectId="defense" />)

    expect(screen.getByText("국방부 산하 4개 기관 연계 시스템")).toBeInTheDocument()
    expect(screen.getByText(/군사법원, 군검찰, 군사경찰, 군교정/)).toBeInTheDocument()
    expect(
        screen.getByRole("heading", {
            name: "수용자 인적정보 및 영장정보 연계 배치 흐름",
        }),
    ).toBeInTheDocument()
    expect(
        screen.getByRole("img", {
            name: /기관별 수용자 정보를 검증해 군교정 DB에 반영.*세 기관에서 수신한 인적정보와 영장정보를 연계 배치가 검증해.*중단되면 해당 기관 배치를 다시 실행/,
        }),
    ).toBeInTheDocument()
    expect(screen.getAllByText("군사법원").length).toBeGreaterThan(0)
    expect(screen.getAllByText("군검찰").length).toBeGreaterThan(0)
    expect(screen.getAllByText("군사경찰").length).toBeGreaterThan(0)
    expect(screen.getByText("수용자 정보")).toBeInTheDocument()
    expect(screen.getByText("검증 배치")).toBeInTheDocument()
    expect(screen.getByText("군교정 DB")).toBeInTheDocument()
    expect(screen.getByText("중단 단계 확인 후 재실행")).toBeInTheDocument()
    expect(
        screen.getByRole("region", {
            name: "기관별 수용자 정보를 검증해 군교정 DB에 반영 가로 스크롤 영역",
        }),
    ).toHaveAttribute("tabindex", "0")

    const problems = document.getElementById("project-problems")

    expect(problems).toHaveTextContent("레거시 환경에서의 개발 경험")
    expect(screen.queryByText("문제와 해결 방법")).toBeNull()
    expect(screen.getByText(/폐쇄망에서 Java 8/)).toBeVisible()
    expect(problems).toHaveTextContent("CSRF 토큰을 WebSquare 공통 요청에 포함")
    expect(problems).toHaveTextContent("필터에서 차단")
    expect(problems).toHaveTextContent("업로드 권한과 파일 정보를 검증")
    expect(problems).toHaveTextContent("Presigned URL")
    expect(problems).toHaveTextContent("브라우저가 파일 저장 시스템으로 직접 전송")
    expect(problems).toHaveTextContent("Presigned URL로 대용량 파일 직접 업로드")
    expect(problems).not.toHaveTextContent("Jenkins")
    const experience = screen.getByRole("region", { name: "운영 경험" })
    expect(experience).toHaveTextContent("중단된 배치를 복구했습니다")
    expect(experience).toHaveTextContent("Jenkins 배치 이력과 JEUS 로그, Tibero 데이터")

    expect(document.body).not.toHaveTextContent("기관 A")
    expect(document.body).not.toHaveTextContent("기관 B")
    expect(document.body).not.toHaveTextContent("기관 C")
    expect(document.body).not.toHaveTextContent("연계 배치 3종")
    expect(document.body).not.toHaveTextContent("log → DB → batch")
    expect(document.body).not.toHaveTextContent("WebSquare 보안 연동")
    expect(document.body).not.toHaveTextContent("Apache Tika")
})

test("상세 상단에 확인한 범위를 상태 점 없이 문장으로 한 번 보여준다", () => {
    renderWithRouter(<ProjectCaseStudy projectId="happygallery" />)

    const verification = screen.getByRole("region", { name: "확인한 범위" })
    const hero = screen.getByRole("heading", { level: 1 }).closest("header")

    expect(
        hero.compareDocumentPosition(verification) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(verification).toHaveTextContent(caseResults.happygallery)
    expect(verification).toHaveTextContent("실제 외부 계정 연동은 확인하지 않았습니다")
    expect(within(verification).queryByRole("listitem")).not.toBeInTheDocument()
    // 확인한 범위 문장은 상단 정보에서 반복하지 않는다.
    expect(hero).not.toHaveTextContent(caseResults.happygallery)
})

test("검색에서 연 사례는 대표 목록에 없어도 해당 원문과 화면을 보여준다", () => {
    render(
        <MemoryRouter initialEntries={["/projects/happygallery?case=12#project-problems"]}>
            <ProjectCaseStudy projectId="happygallery" />
        </MemoryRouter>,
    )
    const region = screen.getByRole("region", { name: "문제와 해결 방법" })
    expect(within(region).getAllByRole("article")).toHaveLength(1)
    expect(region).toHaveTextContent("스마트스토어 주문을 공유 재고에 한 번만 반영")
    expect(within(region).getByRole("link", { name: /다른 해결 사례 보기/ })).toHaveAttribute(
        "href",
        "/projects/happygallery#project-problems",
    )
})

test("다른 해결 사례를 열면 방금 읽은 사례는 제외한다", () => {
    render(
        <MemoryRouter initialEntries={["/projects/happygallery?case=20#project-problems"]}>
            <ProjectCaseStudy projectId="happygallery" />
        </MemoryRouter>,
    )
    const region = screen.getByRole("region", { name: "문제와 해결 방법" })
    expect(region).toHaveTextContent("IDOR 방지")
    fireEvent.click(within(region).getByRole("link", { name: /다른 해결 사례 보기/ }))
    expect(region).not.toHaveTextContent("IDOR 방지")
    expect(region).toHaveTextContent("비관적 락")
})
