import "./../styles/interviewCard.css";
import { ArrowRight, Clock3 } from "lucide-react";

function InterviewCard({ interview, onStart }) {
    const Icon = interview.icon;
    return (
        <div className="interview-card">

            <div className="interview-card-top">

                <div className="interview-icon">
    <Icon size={28} />
</div>

                <span className="interview-category">
                    {interview.category}
                </span>

            </div>

            <h3>{interview.title}</h3>

            <p>
                {interview.description}
            </p>

            

            <div className="interview-footer">

                <div className="duration">

                    <Clock3 size={18} />

                    <span>15 - 60 mins</span>

                </div>

               <button onClick={() => onStart(interview)}>

    Start

    <ArrowRight size={18} />

</button>

            </div>

        </div>
    );
}

export default InterviewCard;