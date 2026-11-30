import { useRef } from "react"
import { Link } from "react-router-dom"
import { careerStatement } from "../../data/careerStatement"
import { careerStatementDownload } from "../../data/downloads"
import { siteUrl } from "../../data/routeMeta"
import { assetPath } from "../../utils/assetPath"
import { usePrintReadiness } from "./usePrintReadiness"
import "../../css/CareerStatement.css"

const ProjectExperience = ({ project }) => (
    <section className="career-document__project" aria-labelledby={`career-${project.id}`}>
        <div className="career-document__project-heading">
            <h3 id={`career-${project.id}`}>{project.title}</h3>
            <span>{project.period}</span>
        </div>
        <p className="career-document__context">{project.context}</p>
        <p className="career-document__stack">{project.tags.join(" / ")}</p>
        <ul className="career-document__items">
            {project.items.map((item) => (
                <li key={item.title}>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                    {item.verification && (
                        <p className="career-document__verification">{item.verification}</p>
                    )}
                </li>
            ))}
        </ul>
        {project.verification && (
            <p className="career-document__verification">{project.verification}</p>
        )}
    </section>
)

const PageFooter = ({ page }) => (
    <footer className="career-document__footer">
        <span>{careerStatement.profile.name} / 경력기술서</span>
        <a href={siteUrl}>상세 구현과 검증 기록: {siteUrl.replace("https://", "")}</a>
        <span>{page} / 2</span>
    </footer>
)

const CareerStatementPage = () => {
    const documentRef = useRef(null)
    usePrintReadiness(documentRef, "career-print-mode")

    return (
        <div className="career-print">
            <nav className="career-print__toolbar" aria-label="경력기술서 도구">
                <Link to="/">← 포트폴리오</Link>
                <a
                    href={assetPath(careerStatementDownload.fileName)}
                    download={careerStatementDownload.fileName}
                >
                    {careerStatementDownload.label}
                </a>
                <button type="button" onClick={() => window.print()}>
                    인쇄
                </button>
            </nav>
            <main className="career-document" ref={documentRef}>
                <article className="career-document__page">
                    <header className="career-document__header">
                        <p className="career-document__eyebrow">경력기술서</p>
                        <h1 data-route-heading="/career/print">
                            {careerStatement.profile.name}
                            <span>{careerStatement.role}</span>
                        </h1>
                        <div className="career-document__contact">
                            <a href={`mailto:${careerStatement.profile.email}`}>
                                {careerStatement.profile.email}
                            </a>
                            <a href={careerStatement.profile.github}>
                                {careerStatement.profile.github.replace("https://", "")}
                            </a>
                        </div>
                        <p className="career-document__intro">{careerStatement.introduction}</p>
                    </header>
                    <div className="career-document__section-heading">
                        <h2>
                            {careerStatement.career.organization}
                            <span>{careerStatement.career.position}</span>
                        </h2>
                        <span>{careerStatement.career.period}</span>
                    </div>
                    {careerStatement.careerProjects.map((project) => (
                        <ProjectExperience key={project.id} project={project} />
                    ))}
                    <PageFooter page={1} />
                </article>
                <article className="career-document__page">
                    <header className="career-document__header">
                        <p className="career-document__eyebrow">
                            {careerStatement.profile.name} / 경력기술서
                        </p>
                        <h2 className="career-document__title">개인 프로젝트</h2>
                        <p className="career-document__intro">
                            {careerStatement.personalIntroduction}
                        </p>
                    </header>
                    {careerStatement.personalProjects.map((project) => (
                        <ProjectExperience key={project.id} project={project} />
                    ))}
                    <PageFooter page={2} />
                </article>
            </main>
        </div>
    )
}

export default CareerStatementPage
