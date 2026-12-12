import { projectSummariesById } from "../data/projectSummaries"
import { Link } from "react-router-dom"
import { assetPath } from "../utils/assetPath"
import { careerStatementDownload } from "../data/downloads"

const Header = () => (
    <header className="home-header">
        <nav aria-label="포트폴리오 탐색">
            <a href="#career">경력</a>
            <a href="#work">{projectSummariesById.happygallery.title}</a>
            <Link to="/search">문서 검색</Link>
        </nav>
        <div className="home-downloads">
            <a href={assetPath("임정규_포트폴리오.pdf")} download>
                포트폴리오 PDF
            </a>
            <a
                href={assetPath(careerStatementDownload.fileName)}
                download
                aria-label={careerStatementDownload.label}
            >
                경력기술서 PDF
            </a>
        </div>
    </header>
)
export default Header
