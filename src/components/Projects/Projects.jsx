import { flushSync } from "react-dom";
import { useRef, useState } from "react";
import { ProjectsData } from "./ProjectsData";
import "./style.css";

const featuredTitles = ["SpendWise", "Stock Market Dashboard", "Leads & Reference Tracker"];
const featured = featuredTitles.map(title => ProjectsData.find(project => project.title === title));
const archive = ProjectsData.filter(project => !featuredTitles.includes(project.title));

function ProjectCard({ project, onDetails }) {
    return (
        <article className="work-card">
            {project.img && <img src={project.img} loading="lazy" alt="" />}
            <div className="work-card-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="work-actions">
                    {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer">
                            {project.link.includes("github.io") ? "Live demo" : "Source code"} ↗
                        </a>
                    )}
                    <button type="button" onClick={() => onDetails(project)}>Details</button>
                </div>
            </div>
        </article>
    );
}

export default function Projects() {
    const [selected, setSelected] = useState(null);
    const dialog = useRef(null);

    function showDetails(project) {
        flushSync(() => setSelected(project));
        dialog.current.showModal();
    }

    return (
        <section className="project" id="project" aria-labelledby="project-title">
            <h2 id="project-title">Selected Projects</h2>
            <div className="work-grid">
                {featured.map(project => <ProjectCard key={project.title} project={project} onDetails={showDetails} />)}
            </div>
            <details className="work-archive">
                <summary>More projects ({archive.length})</summary>
                <div className="work-grid">
                    {archive.map(project => <ProjectCard key={project.title} project={project} onDetails={showDetails} />)}
                </div>
            </details>
            <dialog ref={dialog} className="work-dialog" aria-labelledby="work-dialog-title">
                <form method="dialog"><button type="submit" className="button">Close</button></form>
                {selected && (
                    <div>
                        <h3 id="work-dialog-title">{selected.title}</h3>
                        <p>{selected.description}</p>
                        <ul>{selected.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                        {selected.link && <a href={selected.link} target="_blank" rel="noreferrer">Open project ↗</a>}
                    </div>
                )}
            </dialog>
        </section>
    );
}
