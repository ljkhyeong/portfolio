import { education, personalActivities } from "../data/profile"
import { homeSkillGroups } from "../data/homeSkills"

const About = () => (
    <>
        <section className="home-section" id="skills">
            <h2>기술 스택</h2>
            <dl>
                {homeSkillGroups.map(({ label, items }) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{items.join(", ")}</dd>
                    </div>
                ))}
            </dl>
        </section>
        <section className="home-section" id="education">
            <h2>교육 및 스터디</h2>
            <h3>
                {education.organization} <small>{education.period}</small>
            </h3>
            <p>{education.summary}</p>
            <div className="home-card__links">
                {personalActivities.map(({ id, title, links }) => (
                    <a key={id} href={links[0].href} target="_blank" rel="noreferrer">
                        {title} ↗
                    </a>
                ))}
            </div>
        </section>
    </>
)
export default About
