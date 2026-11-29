import path from "node:path"
import { careerStatementDownload } from "../src/data/downloads.js"
import {
    careerStatementPdfSourceTargets,
    createSourceFingerprint,
    repositoryRoot,
} from "./artifact-inputs.mjs"
import {
    createPortfolioPdfFingerprint,
    portfolioPdfManifestPath,
} from "./portfolio-pdf-fingerprint.mjs"

export const pdfDocuments = {
    portfolio: {
        outputPath: path.join(repositoryRoot, "public", "임정규_포트폴리오.pdf"),
        manifestPath: portfolioPdfManifestPath,
        printPath: "/portfolio/print",
        fingerprint: createPortfolioPdfFingerprint,
    },
    career: {
        outputPath: path.join(repositoryRoot, "public", careerStatementDownload.fileName),
        manifestPath: path.join(repositoryRoot, "scripts", "career-statement-pdf.manifest.json"),
        printPath: "/career/print",
        fingerprint: () => createSourceFingerprint({ targets: careerStatementPdfSourceTargets }),
    },
}

export const getPdfDocument = (name = "portfolio") => {
    const document = Object.hasOwn(pdfDocuments, name) ? pdfDocuments[name] : undefined
    if (!document) {
        throw new Error(`지원하지 않는 PDF 문서입니다: ${name}`)
    }
    return document
}
