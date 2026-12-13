import SectionHeading from "./SectionHeading"
import HighlightedText from "./HighlightedText"
import { Link } from "react-router-dom"
import { careers, formatPeriod } from "../data/profile"
import { projectSummariesById } from "../data/projectSummaries"
import { warrantTelecom } from "../data/warrantEvidence"

const CareerSummary = ({ print = false }) => {
    const career = careers[0]

    return (
        <section className="home-section" id="career" aria-labelledby="career-title">
            <div className="home-section__head">
                <SectionHeading icon="career" id="career-title">
                    경력
                </SectionHeading>
                <p>
                    {career.organization} {career.position}, {career.period}
                </p>
            </div>
            <ol className="home-career" aria-label={`${career.organization} 수행 프로젝트`}>
                {career.projectIds.map((id) => {
                    const project = projectSummariesById[id]

                    return (
                        <li key={id}>
                            <article className="home-card home-career__card">
                                <p className="home-card__meta">
                                    {formatPeriod(project.period)}, {project.stage}
                                </p>
                                <h3>
                                    <Link to={project.route}>{project.title}</Link>
                                </h3>
                                {project.collaboration && (
                                    <p className="home-card__scope">
                                        {[project.collaboration, project.agencyScope]
                                            .filter(Boolean)
                                            .join(", ")}
                                    </p>
                                )}
                                <p>
                                    <HighlightedText
                                        text={
                                            !print && id === "warrant"
                                                ? warrantTelecom.design
                                                : project.homeSummary
                                        }
                                        highlight={project.homeHighlight}
                                    />
                                </p>
                                <p>
                                    <HighlightedText
                                        text={project.homeStory}
                                        highlight={project.homeHighlight}
                                    />
                                </p>
                                <p className="home-card__links">
                                    <Link
                                        to={project.route}
                                        aria-label={`${project.title} 프로젝트 상세 보기`}
                                    >
                                        상세 보기 <span aria-hidden="true">→</span>
                                    </Link>
                                </p>
                            </article>
                        </li>
                    )
                })}
            </ol>
        </section>
    )
}

export default CareerSummary
