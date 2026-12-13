import SectionHeading from "../SectionHeading"
import "../../css/CaseMetaSection.css"

const CaseMetaSection = ({
    id,
    headingId,
    technologies,
    technologyLabel,
    links = [],
    linkNote,
}) => (
    <section className="case-meta" id={id} aria-labelledby={headingId}>
        <div className="case-meta__stack">
            <div className="case-section-heading">
                <SectionHeading icon="stack" id={headingId}>
                    사용 기술
                </SectionHeading>
            </div>
            <ul aria-label={technologyLabel}>
                {technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                ))}
            </ul>
        </div>
        {/* 연결할 주소도 안내도 없으면 빈 제목만 남으므로 링크 칸을 그리지 않는다. */}
        {links.length > 0 || linkNote ? (
            <div className="case-meta__links">
                <div className="case-section-heading">
                    <SectionHeading icon="links">관련 링크</SectionHeading>
                </div>
                {links.length > 0 ? (
                    <ul>
                        {links.map((link) => (
                            <li key={link.label}>
                                {/* 비공개 저장소는 방문자에게 404가 되므로 주소 없이 이름만 표시한다. */}
                                {link.href ? (
                                    <a href={link.href} target="_blank" rel="noreferrer">
                                        <span>{link.label}</span>
                                        <span aria-hidden="true">↗</span>
                                    </a>
                                ) : (
                                    <span className="case-meta__link-text">{link.label}</span>
                                )}
                                {link.note ? <p>{link.note}</p> : null}
                            </li>
                        ))}
                    </ul>
                ) : null}
                {linkNote ? <p className="case-meta__link-note">{linkNote}</p> : null}
            </div>
        ) : null}
    </section>
)

export default CaseMetaSection
