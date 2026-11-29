import { readFile } from "node:fs/promises"
import { readArtifactManifest, verifyArtifactManifest } from "./artifact-manifest.mjs"
import { validatePdfArtifact } from "./artifact-validation.mjs"
import { pdfDocuments } from "./pdf-documents.mjs"

for (const document of Object.values(pdfDocuments)) {
    const [manifest, currentFingerprint, pdf] = await Promise.all([
        readArtifactManifest(document.manifestPath),
        document.fingerprint(),
        readFile(document.outputPath),
    ])
    const { size } = validatePdfArtifact(pdf)
    verifyArtifactManifest({
        artifact: pdf,
        artifactPath: document.outputPath,
        expectedRendererId: "chrome",
        manifest,
        sourceSha256: currentFingerprint,
    })
    console.log(`PDF 최신 상태 확인: ${document.outputPath} (${size} bytes)`)
}
