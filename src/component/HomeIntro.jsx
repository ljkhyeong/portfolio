import { portfolioProfile } from "../data/profile"
import { homeHeroContent } from "../data/homeHero"

const HomeIntro = () => (
    <section className="home-intro" id="top" aria-labelledby="home-hero-title">
        <h1 id="home-hero-title" data-route-heading="/">
            {portfolioProfile.name} <span>{homeHeroContent.role}</span>
        </h1>
        <p className="home-lead">{homeHeroContent.headline}</p>
        <p>{homeHeroContent.summary}</p>
    </section>
)
export default HomeIntro
