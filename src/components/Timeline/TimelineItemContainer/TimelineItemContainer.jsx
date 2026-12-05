export default function TimelineItemContainer({ item }) {
    const metadata = [item.employmentType, item.location, item.workplace].filter(Boolean);

    return (
        <details className="history-card" open={item.isExpanded}>
            <summary>
                <strong>{item.position}</strong>
                <span>{item.company} · {item.time}</span>
            </summary>
            <div className="history-body">
                {metadata.length > 0 && <p>{metadata.join(" · ")}</p>}
                <ul>{item.descriptionItems.map(description => <li key={description}>{description}</li>)}</ul>
                {item.skills?.length > 0 && (
                    <ul className="experience-skills" aria-label="Related skills">
                        {item.skills.map(skill => <li key={skill}>{skill}</li>)}
                    </ul>
                )}
            </div>
        </details>
    );
}
