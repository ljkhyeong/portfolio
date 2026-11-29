import { createHash } from "node:crypto"
import { readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

export const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

const runtimeSourceTargets = [
    "src/data/hlsEvidence.js",
    "src/component/HighlightedText.jsx",
    "package.json",
    "package-lock.json",
    "vite.config.js",
    "scripts/asset-versions.mjs",
    "src/index.css",
    "public/fonts/portfolio-sans.woff2",
    "public/fonts/portfolio-display.woff2",
]

const commonRenderSourceTargets = [
    ...runtimeSourceTargets,
    "index.html",
    "src/main.jsx",
    "src/App.jsx",
    "src/App.css",
    "src/css/PortfolioTheme.css",
    "src/component/Main.jsx",
    "src/component/CareerSummary.jsx",
    "src/component/Header.jsx",
    "src/component/HomeIntro.jsx",
    "src/component/PortfolioNavigation.jsx",
    "src/component/Projects.jsx",
    "src/component/About.jsx",
    "src/component/CareerTimeline.jsx",
    "src/component/GithubActivity.jsx",
    "src/component/NotFound.jsx",
    "src/component/ScrollToTopButton.jsx",
    "src/css/PortfolioNavigation.css",
    "src/css/Home.css",
    "src/css/ScrollToTopButton.css",
    "src/data/profile.js",
    "src/data/downloads.js",
    "src/data/homeHero.js",
    "src/data/githubActivity.json",
    "src/data/homeSkills.js",
    "src/data/timeline.js",
    "src/data/projectSummaries.js",
    "src/data/warrantEvidence.js",
    "src/data/routeMeta.js",
    "src/data/projectOg.js",
    "src/utils/assetPath.js",
    "src/utils/assetVersion.js",
    "src/utils/coverImage.js",
    "src/utils/githubActivity.js",
    "public/ljkhyeong-avatar.png",
]

const artifactPipelineSourceTargets = [
    "scripts/artifact-inputs.mjs",
    "scripts/artifact-manifest.mjs",
    "scripts/artifact-validation.mjs",
]

export const ogCoverSourceTargets = [
    ...commonRenderSourceTargets,
    ...artifactPipelineSourceTargets,
    "scripts/generate-og-cover.mjs",
    "scripts/og-cover-fingerprint.mjs",
]

export const projectOgSourceTargets = [
    ...runtimeSourceTargets,
    ...artifactPipelineSourceTargets,
    "scripts/generate-og-cover.mjs",
    "scripts/og-cover-fingerprint.mjs",
    "og-preview.html",
    "src/component/share/og-entry.jsx",
    "src/component/share/ProjectOgPreview.jsx",
    "src/data/projectOg.js",
    "src/data/projectSummaries.js",
    "src/css/ProjectOg.css",
    "src/component/project/diagrams/BatonServiceFlowDiagram.jsx",
    "src/component/project/diagrams/useCenteredDiagramViewport.js",
    "src/css/BatonServiceFlowDiagram.css",
    "src/data/batonServicePresentation.js",
]

export const portfolioPdfSourceTargets = [
    ...commonRenderSourceTargets,
    ...artifactPipelineSourceTargets,
    "src/component/print/PortfolioPrintPage.jsx",
    "src/component/print/usePrintReadiness.js",
    "src/css/PortfolioPrint.css",
    "scripts/generate-portfolio-pdf.mjs",
    "scripts/generate-portfolio-pdf-webkit.swift",
    "scripts/pdf-browser-support.mjs",
    "scripts/portfolio-pdf-fingerprint.mjs",
    "scripts/pdf-documents.mjs",
]

export const careerStatementPdfSourceTargets = [
    ...runtimeSourceTargets,
    ...artifactPipelineSourceTargets,
    "index.html",
    "src/main.jsx",
    "src/App.jsx",
    "src/App.css",
    "src/css/PortfolioTheme.css",
    "src/component/print/CareerStatementPage.jsx",
    "src/component/print/usePrintReadiness.js",
    "src/css/CareerStatement.css",
    "src/data/careerStatement.js",
    "src/data/downloads.js",
    "src/data/profile.js",
    "src/data/projectSummaries.js",
    "src/data/warrantEvidence.js",
    "src/data/routeMeta.js",
    "src/data/projectOg.js",
    "src/utils/assetPath.js",
    "src/utils/assetVersion.js",
    "scripts/generate-portfolio-pdf.mjs",
    "scripts/generate-portfolio-pdf-webkit.swift",
    "scripts/pdf-browser-support.mjs",
    "scripts/pdf-documents.mjs",
]

export const createSourceFingerprint = async ({ root = repositoryRoot, targets }) => {
    const hash = createHash("sha256")

    for (const target of [...new Set(targets)].sort()) {
        hash.update(target)
        hash.update("\0")
        hash.update(await readFile(path.join(root, target)))
        hash.update("\0")
    }

    return hash.digest("hex")
}
