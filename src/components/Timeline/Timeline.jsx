import TimelineItemContainer from "./TimelineItemContainer/TimelineItemContainer";
import TimelineData from "./TimelineData";

export default function Timeline() {
    return (
        <section className="timeline" id="timeline" aria-labelledby="experience-title">
            <h2 className="title" id="experience-title">Experience</h2>
            {TimelineData.map(item => <TimelineItemContainer key={item.company + item.position} item={item} />)}
        </section>
    );
}
