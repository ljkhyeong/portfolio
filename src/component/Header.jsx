import { projectSummariesById } from "../data/projectSummaries"
import { portfolioProfile } from "../data/profile"
import { Link } from "react-router-dom"
import { assetPath } from "../utils/assetPath"
import { careerStatementDownload } from "../data/downloads"

const Header = () => (
    <header className="home-header">
        <a className="home-brand" href="#top" aria-label={`${portfolioProfile.name} 소개`}>
            <svg width="33" height="33" viewBox="0 0 32 32" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="currentColor" />
                <path d="M10 7h12v12a6 6 0 0 1-12 0" fill="none" stroke="white" strokeWidth="4" />
            </svg>
            {portfolioProfile.name}
        </a>
        <nav aria-label="포트폴리오 탐색">
            <a href="#career">경력</a>
            <a href="#work">{projectSummariesById.happygallery.title}</a>
            <a href="#skills">기술 스택</a>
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
                경력기술서 PDF{" "}
                <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
                </svg>
            </a>
        </div>
    </header>
)
export default Header
