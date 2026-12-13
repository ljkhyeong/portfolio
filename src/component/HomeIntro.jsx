import { portfolioProfile } from "../data/profile"
import { homeHeroContent } from "../data/homeHero"
import DeliveryStack from "./DeliveryStack"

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
            <div>
                <p className="landing-role">
                    {homeHeroContent.role} {portfolioProfile.name}
                </p>
                <h1 id="home-hero-title" data-route-heading="/">
                    {homeHeroContent.opening}
                    <br />
                    {homeHeroContent.promise}
                </h1>
                <p className="landing-copy">
                    {homeHeroContent.introduction} {homeHeroContent.delivery}
                </p>
                <div className="landing-actions">
                    <a href="#career">
                        프로젝트 보기 <span aria-hidden="true">↓</span>
                    </a>
                    <a href="#contact">
                        연락하기 <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>
            <DeliveryStack />
        </section>
    )
export default HomeIntro
