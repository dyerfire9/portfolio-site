import { BsCloud, BsCodeSlash, BsDiagram3, BsHddStack } from "react-icons/bs";
import softwareGroups from "./SoftwareData";
import "./style.css";

const categoryIcons = {
    cloud: BsCloud,
    data: BsDiagram3,
    databases: BsHddStack,
    development: BsCodeSlash
};

export default function Software() {
    return (
        <section className="software" id="software" aria-labelledby="software-title">
            <h2 className="software-title" id="software-title">Software &amp; Tools</h2>
            <div className="software-groups">
                {softwareGroups.map(({ id, title, tools, focus }) => {
                    const Icon = categoryIcons[id];

                    return (
                        <article className={`software-group software-group--${id}`} key={id}>
                            <div className="software-group-header">
                                <span className="software-icon"><Icon aria-hidden="true" /></span>
                                <h3>{title}</h3>
                            </div>
                            <ul className="software-tools" aria-label={title}>
                                {tools.map(tool => (
                                    <li key={tool} className={focus?.includes(tool) ? "software-tool-focus" : undefined}>
                                        {tool}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
