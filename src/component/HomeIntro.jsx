import { portfolioProfile } from "../data/profile"
import { homeHeroContent, homeQuestions } from "../data/homeHero"
import { Link } from "react-router-dom"
import { projectSummariesById } from "../data/projectSummaries"

const CaseQuestion = ({ question, index }) => {
    const { title, cases, topic } = question
    return (
        <details className="case-question" open={index === 0}>
            <summary>
                <span className="case-number" aria-hidden="true">
                    0{index + 1}
                </span>
                <strong>{title}</strong>
                <span className="case-origin">{topic}</span>
                <span className="case-toggle" aria-hidden="true" />
            </summary>
            <ul className="case-answer">
                {cases.map(({ title: label, text, project = "happygallery", target }) => (
                    <li key={label}>
                        <Link to={projectSummariesById[project].route + target}>
                            <b>
                                {label} <span aria-hidden="true">↗</span>
                            </b>
                            {text}
                        </Link>
                    </li>
                ))}
            </ul>
        </details>
    )
}

const HomeIntro = ({ print = false }) =>
    print ? (
        <section className="home-intro" id="top" aria-labelledby="home-hero-title">
            <h1 id="home-hero-title" data-route-heading="/">
                {portfolioProfile.name} <span>{portfolioProfile.role}</span>
            </h1>
            <p className="home-lead">{homeHeroContent.headline}</p>
            <p>{homeHeroContent.summary}</p>
        </section>
    ) : (
        <section className="landing-intro" id="top" aria-labelledby="home-hero-title">
            <div className="landing-byline">
                <p className="landing-role">
                    {portfolioProfile.role} {portfolioProfile.name}
                </p>
                <h1 id="home-hero-title" data-route-heading="/">
                    {homeHeroContent.title}
                </h1>
            </div>
            <p className="landing-product">{homeHeroContent.productIntroduction}</p>
            <p className="landing-approach">
                {homeHeroContent.approach}
                <span>({homeHeroContent.approachNote})</span>
            </p>
            <p className="landing-copy">
                {homeHeroContent.introduction}
                <br />
                {homeHeroContent.personalProjectIntroduction}
            </p>
            <div className="case-index">
                <h2>프로젝트에서 마주한 질문들</h2>
                <a href="#career">
                    프로젝트 보기 <span aria-hidden="true">↓</span>
                </a>
            </div>
            {homeQuestions.map((question, index) => (
                <CaseQuestion key={question.title} question={question} index={index} />
            ))}
        </section>
    )
export default HomeIntro
