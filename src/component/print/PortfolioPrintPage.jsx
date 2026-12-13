import { useRef } from "react"
import { Link } from "react-router-dom"
import Main from "../Main"
import { usePrintReadiness } from "./usePrintReadiness"
import "../../css/PortfolioPrint.css"

const PortfolioPrintPage = () => {
    const documentRef = useRef(null)

    usePrintReadiness(documentRef, "portfolio-print-mode")

    return (
        <div className="portfolio-web-print">
            <nav className="print-toolbar" aria-label="인쇄본 도구">
                <Link to="/">← 웹 포트폴리오</Link>
                <span>웹 포트폴리오의 인쇄용 페이지</span>
                <button type="button" onClick={() => window.print()}>
                    인쇄 또는 PDF 저장
                </button>
            </nav>
            <div className="portfolio-web-print__document" ref={documentRef}>
                <Main print />
            </div>
        </div>
    )
}

export default PortfolioPrintPage
