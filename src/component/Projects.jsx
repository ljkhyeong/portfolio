import SectionHeading from "./SectionHeading"
import HighlightedText from "./HighlightedText"
import { Link } from "react-router-dom"
import { assetPath } from "../utils/assetPath"
import { coverImageOf, coverVariantsOf } from "../utils/coverImage"
import { projectSummaries } from "../data/projectSummaries"
import { formatPeriod } from "../data/profile"

const ProjectLinks = ({ project }) => (
    <p className="home-card__links">
        <Link to={project.route} aria-label={`${project.title} 프로젝트 상세 보기`}>
            상세 보기 <span aria-hidden="true">→</span>
        </Link>
        {project.liveSite && (
            <a
                href={project.liveSite.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} ${project.liveSite.label} 새 창에서 보기`}
            >
                {project.liveSite.label} <span aria-hidden="true">↗</span>
            </a>
        )}
        {project.homeRepository && (
            <a
                href={project.homeRepository.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} ${project.homeRepository.label} 저장소 새 창에서 보기`}
            >
                {project.homeRepository.label} <span aria-hidden="true">↗</span>
            </a>
        )}
    </p>
)

const ProjectCover = ({ project }) => {
    const shot = project.coverScreenshot
    const image = coverImageOf(shot)
    const srcSet = [...coverVariantsOf(image), image]
        .map((candidate) => `${assetPath(candidate.src)} ${candidate.width}w`)
        .join(", ")

    return (
        <figure className="home-shot">
            <Link to={project.route} aria-label={`${project.title} ${shot.label} 화면과 상세 보기`}>
                <img
                    src={assetPath(image.src)}
                    srcSet={srcSet}
                    sizes="(max-width: 760px) 100vw, 370px"
                    alt={shot.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                />
            </Link>
            <figcaption>
                <strong>{shot.label}</strong> {shot.note}
            </figcaption>
        </figure>
    )
}

const personalProjects = projectSummaries.filter((project) => project.projectType === "personal")

const Projects = ({ print = false }) => (
    <section className="home-section" id="work" aria-labelledby="personal-projects-title">
        <SectionHeading icon="projects" id="personal-projects-title">
            개인 프로젝트
        </SectionHeading>
        {personalProjects.map((project) => (
            <article className="home-feature" key={project.id}>
                <div>
                    <h3>
                        <Link to={project.route}>{project.title}</Link>{" "}
                        <small>{formatPeriod(project.period)}</small>
                    </h3>
                    {print && project.homeStory ? (
                        <>
                            <p>{project.homeSummary}</p>
                            <p>
                                <HighlightedText
                                    text={project.homeStory}
                                    highlight={project.homeHighlight}
                                />
                            </p>
                            <p className="home-card__check">{project.homeCheck}</p>
                        </>
                    ) : (
                        <p>{project.summary}</p>
                    )}
                    <ProjectLinks project={project} />
                </div>
                {project.coverScreenshot && <ProjectCover project={project} />}
                {!print && project.exampleQuestion && (
                    <Link
                        className="home-search-example"
                        to={`${project.liveSite.href}?q=${encodeURIComponent(project.exampleQuestion)}`}
                    >
                        <strong>{project.exampleQuestion}</strong>
                        <span>
                            이 질문으로 검색 <span aria-hidden="true">→</span>
                        </span>
                    </Link>
                )}
            </article>
        ))}
    </section>
)
export default Projects
