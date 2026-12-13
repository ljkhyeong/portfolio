import SectionHeading from "./SectionHeading"
import { education, personalActivities } from "../data/profile"
import { homeSkillGroups } from "../data/homeSkills"

const About = () => (
    <>
        <section className="home-section" id="skills">
            <SectionHeading icon="stack">기술 스택</SectionHeading>
            <dl>
                {homeSkillGroups.map(({ label, items }) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{items.join(", ")}</dd>
                    </div>
                ))}
            </dl>
        </section>
        <section className="home-section" id="education" aria-labelledby="education-title">
            <SectionHeading icon="education" id="education-title">
                교육
            </SectionHeading>
            <h3>
                {education.organization} <small>{education.period}</small>
            </h3>
            <p>{education.summary}</p>
        </section>
        <section className="home-section" id="study" aria-labelledby="study-title">
            <SectionHeading icon="study" id="study-title">
                스터디
            </SectionHeading>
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
