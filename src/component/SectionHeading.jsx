import "../css/SectionHeading.css"

const paths = {
    career: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2 M4 6h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z M2 11q10 5 20 0 M12 13v2",
    projects: "M3 3h7v7H3z M14 14h7v7h-7z M3 14h7v7H3z M17.5 2l4.5 4.5-4.5 4.5L13 6.5Z",
    stack: "M12 2 2 7l10 5 10-5Z M2 12l10 5 10-5 M2 17l10 5 10-5",
    education: "M2 9l10-5 10 5-10 5Z M6 11v6q6 5 12 0v-6 M22 9v7",
    study: "M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15",
    mail: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z M2 7l9 6q1 1 2 0l9-6",
    search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z M16 16l5.5 5.5",
    overview: "M9 5H5v17h14V5h-4 M9 2h6v5H9Z M9 12h6 M9 16h4",
    screens: "M2 4h20v13H2Z M12 17v4 M8 21h8 M2 8h20",
    network: "M9 2h6v6H9Z M2 16h6v6H2Z M16 16h6v6h-6Z M12 8v4 M5 16v-4h14v4",
    architecture: "M2 3h7v7H2Z M15 14h7v7h-7Z M6 10v4q0 4 4 4h5 M18 14v-4q0-4-4-4H9",
    code: "M7 7l-5 5 5 5 M17 7l5 5-5 5 M14 4l-4 16",
    problem: "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Z M10 21h4",
    delivery:
        "M6 3v12 M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M21 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M18 9q0 7-9 9",
    operations: "M2 12h5l3-9 4 18 3-9h5",
    documents: "M8 2h9l4 4v12H8Z M16 2v5h5 M4 6H3v16h13 M12 11h5 M12 14h3",
    links: "M10 14l4-4 M9 8l3-3a5 5 0 1 1 7 7l-3 3 M15 16l-3 3a5 5 0 1 1-7-7l3-3",
}

const SectionHeading = ({ as: Heading = "h2", icon, children, ...props }) => (
    <Heading className="section-heading" {...props}>
        <svg
            aria-hidden="true"
            focusable="false"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d={paths[icon]} />
        </svg>
        {children}
    </Heading>
)
export default SectionHeading
