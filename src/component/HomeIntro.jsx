import { portfolioProfile } from "../data/profile"
import featuredProblems from "../data/featuredProblems"
import { homeHeroContent, homeQuestions } from "../data/homeHero"
import { Link } from "react-router-dom"
import { projectSummariesById } from "../data/projectSummaries"
import DeliveryStack from "./DeliveryStack"

const CaseQuestion = ({ question, index }) => {
    const { project, title, delivery } = question
    const { route, navigationLabel } = projectSummariesById[project]
    const { problem, problemNumber, steps } = featuredProblems[project]
    return (
        <details className="case-question" open={index === 0}>
            <summary>
                <span className="case-number" aria-hidden="true">
                    0{index + 1}
                </span>
                <strong>{title}</strong>
                <span className="case-origin">
                    {navigationLabel}
                    {delivery && " · CI/CD"}
                </span>
                <span className="case-toggle" aria-hidden="true" />
            </summary>
            {delivery ? (
                <Link
                    className="landing-diagram"
                    to={route + "#project-delivery"}
                    aria-label="HappyGallery CI/CD 파이프라인 상세 보기"
                >
                    <DeliveryStack />
                    CI/CD 파이프라인 상세 보기 →
                </Link>
            ) : (
                <div className="case-answer">
                    <p>{problem}</p>
                    <ol>
                        {steps.map((step) => (
                            <li key={step.title}>
                                <b>{step.title}</b>
                                {step.description}
                            </li>
                        ))}
                    </ol>
                    <Link to={route + "?case=" + problemNumber + "#project-problems"}>
                        {navigationLabel} 구현 상세 보기 <span aria-hidden="true">→</span>
                    </Link>
                </div>
            )}
        </details>
    )
}

const HomeIntro = ({ print = false }) =>
    print ? (
        <section className="home-intro" id="top" aria-labelledby="home-hero-title">
            <h1 id="home-hero-title" data-route-heading="/">
                {portfolioProfile.name} <span>{homeHeroContent.role}</span>
            </h1>
            <p className="home-lead">{homeHeroContent.headline}</p>
            <p>{homeHeroContent.summary}</p>
        </section>
    ) : (
        <section className="landing-intro" id="top" aria-labelledby="home-hero-title">
            <div className="landing-byline">
                <p className="landing-role">
                    {homeHeroContent.role} {portfolioProfile.name}
                </p>
                <h1 id="home-hero-title" data-route-heading="/">
                    {homeHeroContent.title}
                </h1>
            </div>
            <p className="landing-copy">{homeHeroContent.introduction}</p>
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
