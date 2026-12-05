import EducationItemContainer from "./EducationItemContainer/EducationItemContainer";
import { EducationData } from "./EducationData";

export default function Education() {
    return (
        <section className="education" id="education" aria-labelledby="education-title">
            <h2 className="title" id="education-title">Education</h2>
            {EducationData.map(item => <EducationItemContainer key={item.school} item={item} />)}
        </section>
    );
}
