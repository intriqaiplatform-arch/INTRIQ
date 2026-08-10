import "./../styles/recommendedCard.css";
import { ArrowRight } from "lucide-react";

function RecommendedCard({ title, description, icon: Icon, onClick }) {
    return (
        <div className="recommended-card">

            <div className="recommended-icon">
                <Icon size={30} />
            </div>

            <h3>{title}</h3>

            <p>{description}</p>

            <span className="recommended-tag">
                Recommended
            </span>

            <button onClick={onClick}>
                Start Interview
                <ArrowRight size={18} />
            </button>

        </div>
    );
}

export default RecommendedCard;