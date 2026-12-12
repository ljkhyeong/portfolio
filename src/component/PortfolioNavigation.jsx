import { Link } from "react-router-dom"
import { portfolioProfile } from "../data/profile"
import "../css/PortfolioNavigation.css"
const PortfolioNavigation = ({ label, links, actions }) => (
    <nav className="site-nav site-nav--detail" aria-label={label}>
        <Link
            className="site-nav__brand"
            aria-label={portfolioProfile.name + " 포트폴리오 홈"}
            to="/"
        >
            <strong>{portfolioProfile.name}</strong>
        </Link>
        <div className="site-nav__links">{links}</div>
        <div className="site-nav__actions">{actions}</div>
    </nav>
)
export default PortfolioNavigation
