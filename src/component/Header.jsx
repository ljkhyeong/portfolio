import { portfolioProfile } from "../data/profile"
import { Link } from "react-router-dom"
import { assetPath } from "../utils/assetPath"
import { careerStatementDownload } from "../data/downloads"

const PdfLink = ({ fileName, children }) => (
    <a href={assetPath(fileName)} download aria-label={`${children} 다운로드`}>
        {children}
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
)

const Header = () => (
    <header className="home-header">
        <a className="home-brand" href="#top" aria-label={`${portfolioProfile.name} 소개`}>
            <img src={assetPath("github-profile.jpg")} alt="" width="36" height="36" />
            {portfolioProfile.name}
        </a>
        <nav aria-label="포트폴리오 탐색">
            <a href="#career">경력</a>
            <a href="#work">개인</a>
            <a href="#skills">기술 스택</a>
            <Link to="/search">문서 검색</Link>
        </nav>
        <div className="home-downloads">
            <PdfLink fileName="임정규_포트폴리오.pdf">포트폴리오 PDF</PdfLink>
            <PdfLink fileName={careerStatementDownload.fileName}>경력기술서 PDF</PdfLink>
        </div>
    </header>
)
export default Header
