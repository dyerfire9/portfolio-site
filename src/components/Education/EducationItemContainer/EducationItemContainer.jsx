export default function EducationItemContainer({ item }) {
    return (
        <details className="history-card" open={item.isExpanded}>
            <summary>
                <strong>{item.degree}</strong>
                <span>{item.school} · {item.time}</span>
            </summary>
            <div className="history-body">
                <ul>
                    {item.descriptionItems.map(({ title, list }) => (
                        <li key={title}>
                            {title}
                            {list.length > 0 && <ul>{list.map(course => <li key={course}>{course}</li>)}</ul>}
                        </li>
                    ))}
                </ul>
            </div>
        </details>
    );
}
