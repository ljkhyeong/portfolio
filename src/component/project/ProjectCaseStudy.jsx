import SectionHeading from "../SectionHeading"
import HighlightedText from "../HighlightedText"
import { Link, useLocation, useSearchParams } from "react-router-dom"
import { projectsById } from "../../data/projects"
import { caseResults, caseIntroductions } from "../../data/caseHighlights"
import featuredCasePresentations from "../../data/featuredProblems"
import { formatPeriod } from "../../data/profile"
import ProjectScreenshotGallery from "../ProjectScreenshotGallery"
import PortfolioNavigation from "../PortfolioNavigation"
import CaseMetaSection from "./CaseMetaSection"
import CaseSectionNavigation from "./CaseSectionNavigation"
import { DocumentItems } from "./DocumentList"
import ProblemCases from "./ProblemCases"
import PortfolioFlowDiagram from "./diagrams/PortfolioFlowDiagram"
import WarrantIntegrationDiagram from "./diagrams/WarrantIntegrationDiagram"
import "../../css/Project.css"
import "../../css/EditorialDiagram.css"
import "../../css/CaseShowcase.css"
import VerificationRail from "./VerificationRail"

// 문제 해결 사례와 짝지은 화면은 그 사례 옆에만 두고 대표 화면 묶음에서는 뺀다.
const ProductVisual = ({ project, problems }) => {
    const pairedIds = new Set(problems.map((problem) => problem.screenshotId).filter(Boolean))
    const visibleIds = project.screenshots
        .filter((screenshot) => !pairedIds.has(screenshot.id))
        .map((screenshot) => screenshot.id)

    return (
        <ProjectScreenshotGallery
            project={project}
            context="case-overview"
            visibleScreenshotIds={pairedIds.size > 0 ? visibleIds : undefined}
        />
    )
}

const ProjectEvidenceLinks = ({ project }) => {
    const candidates = [
        project.links?.[0]
            ? {
                  ...project.links[0],
                  shortLabel:
                      project.links[0].shortLabel ??
                      (project.links[0].label.includes("GitHub 저장소")
                          ? "GitHub 저장소"
                          : project.links[0].label),
              }
            : null,
        project.documents?.[0]
            ? {
                  href: project.documents[0].href,
                  label: `대표 문서: ${project.documents[0].label}`,
                  shortLabel: "대표 문서",
              }
            : null,
    ].filter(Boolean)
    const links = candidates.filter(
        (link, index) =>
            candidates.findIndex((candidate) => candidate.href === link.href) === index,
    )

    return (
        <ul className="case-hero__evidence" aria-label="프로젝트 자료 바로가기">
            <li>
                <Link to={`/search?project=${project.id}`}>
                    이 프로젝트 문서 검색 <span aria-hidden="true">→</span>
                </Link>
            </li>
            {links.map((link) => (
                <li key={link.href}>
                    <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${link.label} 새 창에서 보기`}
                    >
                        {link.shortLabel ?? link.label}
                        <span aria-hidden="true">↗</span>
                    </a>
                </li>
            ))}
        </ul>
    )
}

// 긴 목록은 앞의 4건만 펼치고 나머지는 접어 둔다. 남는 항목이 2건 이하면 접지 않는다.
const VISIBLE_LIST_COUNT = 4
const splitLongList = (items) =>
    items.length > VISIBLE_LIST_COUNT + 2
        ? [items.slice(0, VISIBLE_LIST_COUNT), items.slice(VISIBLE_LIST_COUNT)]
        : [items, []]

const MoreItems = ({ count, children }) => (
    <details className="case-more">
        <summary>
            나머지 {count}건 보기
            <span aria-hidden="true" />
        </summary>
        {children}
    </details>
)

const ProjectHeroFacts = ({ project }) => {
    const status = [project.stage, project.visibility].filter(Boolean).join(", ")

    return (
        <dl className="case-hero-facts" aria-label="맡은 일, 기간과 상태">
            <div>
                <dt>맡은 일</dt>
                <dd>{project.role}</dd>
            </div>
            <div>
                <dt>기간</dt>
                <dd>{formatPeriod(project.period)}</dd>
            </div>
            {status ? (
                <div>
                    <dt>상태</dt>
                    <dd>{status}</dd>
                </div>
            ) : null}
        </dl>
    )
}

const HeroAside = ({ project }) => (
    <div className="case-hero__aside">
        <ProjectHeroFacts project={project} />
        <ProjectEvidenceLinks project={project} />
    </div>
)

const ProjectVisual = ({ project, problems }) => {
    if (project.screenshots?.length) {
        return <ProductVisual project={project} problems={problems} />
    }

    if (project.visual === "warrant") {
        return <WarrantIntegrationDiagram />
    }

    if (project.visual === "defense" || project.visual === "knowledge") {
        return <PortfolioFlowDiagram variant={project.visual} />
    }

    return null
}

const ArchitectureSection = ({ project }) => (
    <section
        className="case-architecture"
        id="project-architecture"
        aria-labelledby="architecture-title"
    >
        <div className="case-section-heading">
            <SectionHeading icon="architecture" id="architecture-title">
                {project.architecture.label}
            </SectionHeading>
        </div>
        <PortfolioFlowDiagram
            variant="architecture"
            copy={{
                title: project.architecture.title,
                summary: project.architecture.description,
                note: project.architecture.tradeoff,
            }}
        />
    </section>
)

const DeliverySection = ({ delivery }) => (
    <section id="project-delivery" className="case-delivery" aria-labelledby="delivery-title">
        <div className="case-section-heading">
            <SectionHeading icon="delivery" id="delivery-title">
                CI/CD 파이프라인
            </SectionHeading>
        </div>
        <PortfolioFlowDiagram variant={delivery.variant} copy={delivery} />
        {delivery.groups.map((group) => (
            <div className="delivery-group" key={group.title}>
                <h3>{group.title}</h3>
                {group.scope && <p>{group.scope}</p>}
                {group.paths && (
                    <dl className="delivery-paths">
                        {group.paths.map(([label, detail]) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>{detail}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                <div className="case-notes">
                    {group.items.map(({ id, title, text, href, link }) => (
                        <div key={title} id={id}>
                            <h4>{title}</h4>
                            <p>{text}</p>
                            {href && (
                                <p>
                                    <a href={href}>{link} ↗</a>
                                </p>
                            )}
                        </div>
                    ))}
                </div>
                {group.evidence && (
                    <p>
                        {group.evidence} {group.href && <a href={group.href}>CI 실행 결과 ↗</a>}
                    </p>
                )}
            </div>
        ))}
    </section>
)

const OperationsSection = ({ operations }) => (
    <section id="project-operations" className="case-operations" aria-labelledby="operations-title">
        <div className="case-section-heading">
            <SectionHeading icon="operations" id="operations-title">
                운영 경험
            </SectionHeading>
        </div>
        <p>{operations.monitoring}</p>
        <div className="case-notes">
            <div>
                <h3>{operations.title}</h3>
                <p>{operations.cause}</p>
            </div>
            <div>
                <h3>업무 배치와 지표 수집 분리</h3>
                <p>{operations.change}</p>
                <p>{operations.verification}</p>
            </div>
        </div>
    </section>
)

const CaseDocuments = ({ documents }) => {
    const [visible, rest] = splitLongList(documents)

    return (
        <section
            className="case-documents"
            id="project-documents"
            aria-labelledby="documents-title"
        >
            <div className="case-section-heading">
                <SectionHeading icon="documents" id="documents-title">
                    대표 문서
                </SectionHeading>
            </div>
            <DocumentItems documents={visible} />
            {rest.length > 0 ? (
                <MoreItems count={rest.length}>
                    <DocumentItems documents={rest} />
                </MoreItems>
            ) : null}
        </section>
    )
}

const projectSections = ({
    hasArchitecture,
    experienceOnly,
    hasDelivery,
    hasOperations,
    hasDocuments,
    hasImplementations,
    implementationSectionTitle = "담당 구현",
    systemNavLabel,
}) => [
    { id: "project-overview", label: "개요", mobileLabel: "개요" },
    {
        id: "project-system",
        label: systemNavLabel ?? "대표 화면",
        mobileLabel: (systemNavLabel ?? "대표 화면").includes("화면") ? "화면" : "구성",
    },
    ...(experienceOnly
        ? [{ id: "project-problems", label: "개발 경험", mobileLabel: "개발" }]
        : []),
    ...(hasImplementations
        ? [
              {
                  id: "project-implementations",
                  label: implementationSectionTitle,
                  mobileLabel: implementationSectionTitle === "운영 경험" ? "경험" : "구현",
              },
          ]
        : []),
    ...(hasArchitecture
        ? [{ id: "project-architecture", label: "아키텍처", mobileLabel: "구조" }]
        : []),
    ...(!experienceOnly
        ? [{ id: "project-problems", label: "문제 해결", mobileLabel: "문제" }]
        : []),
    ...(hasDelivery ? [{ id: "project-delivery", label: "CI/CD", mobileLabel: "CI/CD" }] : []),
    ...(hasOperations
        ? [{ id: "project-operations", label: "운영 경험", mobileLabel: "운영" }]
        : []),
    ...(hasDocuments ? [{ id: "project-documents", label: "문서", mobileLabel: "문서" }] : []),
    { id: "project-stack", label: "사용 기술", mobileLabel: "기술" },
]

const ProjectCaseStudy = ({ projectId }) => {
    const project = projectsById[projectId]
    const [params] = useSearchParams()
    const { state } = useLocation()

    if (!project) {
        return null
    }

    const experienceOnly = project.id === "defense"
    const hasArchitecture = Boolean(project.architecture)
    const hasDocuments = Boolean(project.documents?.length)
    const featuredProblemNumbers =
        project.featuredProblemNumbers ?? project.problems.map((problem) => problem.number)
    // 검색에서 연 사례는 대표 목록에 없어도 해당 원문을 직접 보여 준다.
    const selectedProblem = project.problems.find(
        (problem) => problem.number === params.get("case"),
    )
    const featuredProblems = featuredProblemNumbers
        .map((number) => project.problems.find((problem) => problem.number === number))
        .filter(Boolean)
    const visibleProblems = selectedProblem
        ? [selectedProblem]
        : featuredProblems.filter((problem) => problem.number !== state?.previousCase)

    return (
        <main
            className={`case-study-page case-study-page--${project.visual} case-showcase`}
            id="main-content"
        >
            <a className="skip-link" href="#project-title">
                본문으로 건너뛰기
            </a>
            <PortfolioNavigation
                label="프로젝트 상세 탐색"
                links={
                    <Link to={project.projectType === "career" ? "/#career" : "/#work"}>
                        ← 포트폴리오
                    </Link>
                }
            />

            <article className="case-study">
                <header className="case-hero" id="project-overview">
                    <div className="case-hero__heading">
                        <span className="case-kicker">
                            {project.projectType === "career" ? project.category : project.eyebrow}
                        </span>
                        <SectionHeading
                            as="h1"
                            icon="overview"
                            id="project-title"
                            data-route-heading={project.route}
                            tabIndex={-1}
                        >
                            {project.title}
                        </SectionHeading>
                        <div className="case-hero__intro">
                            <p>
                                {project.agencyScope && (
                                    <strong className="case-hero__scope">
                                        {project.agencyScope}
                                    </strong>
                                )}
                                {caseIntroductions[project.id] ?? project.summary}
                            </p>
                        </div>
                    </div>
                    <HeroAside project={project} />
                </header>

                {!experienceOnly && (
                    <VerificationRail
                        projectId={project.id}
                        summary={caseResults[project.id]}
                        note={project.status}
                    />
                )}

                <section
                    className="case-system case-cover"
                    id="project-system"
                    aria-labelledby="system-title"
                >
                    <div className="case-section-heading case-cover__heading">
                        <SectionHeading
                            icon={project.screenshots ? "screens" : "network"}
                            id="system-title"
                        >
                            {project.systemTitle ?? "대표 화면"}
                        </SectionHeading>
                    </div>
                    <ProjectVisual project={project} problems={visibleProblems} />
                    {!project.screenshots && project.visualCaption ? (
                        <p className="case-system__caption">{project.visualCaption}</p>
                    ) : null}
                </section>

                <CaseSectionNavigation
                    sections={projectSections({
                        experienceOnly,
                        hasArchitecture,
                        hasDelivery: Boolean(project.delivery),
                        hasOperations: Boolean(project.operations),
                        hasDocuments,
                        hasImplementations: Boolean(project.implementations?.length),
                        implementationSectionTitle: project.implementationSectionTitle,
                        systemNavLabel: project.systemNavLabel,
                    })}
                />

                {hasArchitecture && <ArchitectureSection project={project} />}
                {experienceOnly && (
                    <section
                        className="case-implementations"
                        id="project-problems"
                        aria-labelledby="experience-title"
                    >
                        <div className="case-section-heading">
                            <SectionHeading icon="overview" id="experience-title">
                                레거시 환경에서의 개발 경험
                            </SectionHeading>
                        </div>
                        <div className="case-implementations__grid">
                            {project.problems.map((item) => (
                                <article className="case-implementations__item" key={item.number}>
                                    <h3>{item.title}</h3>
                                    <p>{item.decision}</p>
                                </article>
                            ))}
                        </div>
                    </section>
                )}
                {project.implementations?.length > 0 ? (
                    <section
                        className="case-implementations"
                        id="project-implementations"
                        aria-labelledby="implementations-title"
                    >
                        <div className="case-section-heading">
                            <SectionHeading
                                icon={
                                    project.implementationSectionTitle === "운영 경험"
                                        ? "operations"
                                        : "code"
                                }
                                id="implementations-title"
                            >
                                {project.implementationSectionTitle ?? "담당 구현"}
                            </SectionHeading>
                        </div>
                        <div className="case-implementations__grid">
                            {project.implementations.map((item) => (
                                <div className="case-implementations__item" key={item.title}>
                                    <h3>{item.title}</h3>
                                    <p>
                                        <HighlightedText
                                            text={item.description}
                                            highlight={item.highlight}
                                        />
                                    </p>
                                    <p>
                                        <HighlightedText
                                            text={item.detail}
                                            highlight={item.detailHighlight}
                                        />
                                    </p>
                                    {item.note ? (
                                        <p className="case-implementations__note">{item.note}</p>
                                    ) : null}
                                </div>
                            ))}
                        </div>
                    </section>
                ) : null}

                {!experienceOnly && (
                    <section
                        className="case-problems"
                        id="project-problems"
                        aria-labelledby="problems-title"
                    >
                        <div className="case-section-heading">
                            <SectionHeading icon="problem" id="problems-title">
                                문제와 해결 방법
                            </SectionHeading>
                        </div>
                        <ProblemCases
                            project={project}
                            problems={visibleProblems}
                            featured={featuredCasePresentations[project.id]}
                        />
                        {selectedProblem ? (
                            <Link
                                className="case-search"
                                to={project.route + "#project-problems"}
                                state={{ previousCase: selectedProblem.number }}
                            >
                                다른 해결 사례 보기 →
                            </Link>
                        ) : (
                            project.problems.length > featuredProblems.length && (
                                <Link
                                    className="case-search"
                                    to={`/search?project=${project.id}&type=problem_solution`}
                                >
                                    다른 문제 해결 사례 검색 →
                                </Link>
                            )
                        )}
                    </section>
                )}
                {project.delivery && <DeliverySection delivery={project.delivery} />}
                {project.operations && <OperationsSection operations={project.operations} />}

                {hasDocuments ? <CaseDocuments documents={project.documents} /> : null}

                <CaseMetaSection
                    id="project-stack"
                    headingId="stack-title"
                    technologies={project.stack}
                    technologyLabel={`${project.title} 기술 스택`}
                    links={project.links}
                    linkNote={project.linkNote}
                />
            </article>
        </main>
    )
}

export default ProjectCaseStudy
