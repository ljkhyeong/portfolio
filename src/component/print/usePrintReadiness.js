import { useEffect } from "react"
import { siteUrl } from "../../data/routeMeta"

const toPublishedHref = (href) => {
    if (!href?.startsWith("/") || href.startsWith("//")) {
        return href
    }

    return new URL(href, siteUrl).toString()
}

const waitForPrintAssets = async (root) => {
    const images = Array.from(root.querySelectorAll("img"))
    const imageReady = images.map((image) => {
        if (image.complete) {
            return image.decode?.().catch(() => undefined) ?? Promise.resolve()
        }

        return new Promise((resolve) => {
            image.addEventListener("load", resolve, { once: true })
            image.addEventListener("error", resolve, { once: true })
        })
    })

    const assetsReady = Promise.all([document.fonts?.ready ?? Promise.resolve(), ...imageReady])

    if (navigator.userAgent.toLowerCase().includes("jsdom")) {
        return
    }

    await Promise.race([assetsReady, new Promise((resolve) => setTimeout(resolve, 5000))])
}

const findHorizontalOverflow = (root) => {
    const rootRect = root.getBoundingClientRect()

    return Array.from(root.querySelectorAll("*"))
        .filter((element) => {
            const style = window.getComputedStyle(element)

            if (
                element.getClientRects().length === 0 ||
                style.display === "none" ||
                style.visibility === "hidden" ||
                style.position === "fixed"
            ) {
                return false
            }

            const rect = element.getBoundingClientRect()
            return rect.left < rootRect.left - 1 || rect.right > rootRect.right + 1
        })
        .map((element) => element.className || element.tagName.toLowerCase())
        .slice(0, 12)
}

export const usePrintReadiness = (documentRef, className) => {
    useEffect(() => {
        const root = documentRef.current
        const originalLinks = []
        let cancelled = false

        document.documentElement.classList.add(className)
        document.body.classList.add(className)
        document.documentElement.dataset.printReady = "loading"

        root.querySelectorAll("a[href]").forEach((anchor) => {
            const href = anchor.getAttribute("href")
            const publishedHref = toPublishedHref(href)

            if (href !== publishedHref) {
                originalLinks.push([anchor, href])
                anchor.setAttribute("href", publishedHref)
            }
        })

        const markPrintReadiness = async () => {
            await waitForPrintAssets(root)

            if (cancelled) {
                return
            }

            const overflowElements = findHorizontalOverflow(root)
            document.documentElement.dataset.printReady = "true"
            document.documentElement.dataset.printOverflowCount = String(overflowElements.length)
            document.documentElement.dataset.printOverflowPages = overflowElements.join(",")
        }

        markPrintReadiness().catch((error) => {
            document.documentElement.dataset.printReady = "error"
            document.documentElement.dataset.printError = error.message
        })

        return () => {
            cancelled = true
            originalLinks.forEach(([anchor, href]) => anchor.setAttribute("href", href))
            document.documentElement.classList.remove(className)
            document.body.classList.remove(className)
            delete document.documentElement.dataset.printReady
            delete document.documentElement.dataset.printOverflowCount
            delete document.documentElement.dataset.printOverflowPages
            delete document.documentElement.dataset.printError
        }
    }, [documentRef, className])
}
