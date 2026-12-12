import "../../css/DocumentList.css"

export const DocumentItems = ({ documents }) => (
    <ul className="document-items">
        {documents.map((doc) => (
            <li key={doc.href}>
                <span className="document-items__type">{doc.type}</span>
                <div>
                    <a
                        href={doc.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${doc.label} 대표 문서 새 창에서 보기`}
                    >
                        <strong>{doc.label}</strong>
                        <span aria-hidden="true">↗</span>
                    </a>
                    <p>{doc.note}</p>
                </div>
            </li>
        ))}
    </ul>
)
