import "../styles/RecentInterviewsModal.css";
import {
    Coffee,
    Gamepad2,
    Database,
    Brain
} from "lucide-react";

import {
    HiOutlineCodeBracket,
    HiOutlineCircleStack,
    HiOutlineRocketLaunch,
    HiOutlineCpuChip,
    HiOutlineCog6Tooth,
    HiOutlineServer,
    HiOutlineGlobeAlt,
    HiOutlineDevicePhoneMobile,
    HiOutlineSparkles,
    HiOutlineBugAnt
} from "react-icons/hi2";
function RecentInterviewsModal({ interviews, onClose }) {
const formatDate = (dateString) => {

    const date = new Date(dateString);

    const today = new Date();

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
        return "Today";
    }

    if (date.toDateString() === yesterday.toDateString()) {
        return "Yesterday";
    }

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

};
const getRoleIcon = (role) => {

    switch (role) {

        case "Java Developer":
            return <Coffee size={20} />;

        case "Game Designer":
            return <Gamepad2 size={20} />;

        case "SQL Developer":
            return <Database size={20} />;

        case "Frontend Developer":
            return <HiOutlineCodeBracket />;

        case "Backend Developer":
            return <HiOutlineServer />;

        case "Full Stack Developer":
            return <HiOutlineGlobeAlt />;

        case "Spring Boot Developer":
            return <HiOutlineRocketLaunch />;

        case "Python Developer":
            return <HiOutlineCpuChip />;

        case "Android Developer":
            return <HiOutlineDevicePhoneMobile />;

        case "AI / ML Engineer":
            return <Brain size={20} />;

        case "Data Scientist":
            return <HiOutlineSparkles />;

        case "Data Analyst":
            return <HiOutlineCircleStack />;

        case "Game Developer":
        case "Unity Developer":
        case "Unreal Engine Developer":
            return <Gamepad2 size={20} />;

        case "UI / UX Designer":
            return <HiOutlineCodeBracket />;

        case "Product Manager":
            return <HiOutlineCog6Tooth />;

        case "QA Engineer":
            return <HiOutlineBugAnt />;

        case "DevOps Engineer":
            return <HiOutlineServer />;

        default:
            return <HiOutlineCodeBracket />;
    }

};
    return (

        <div className="modal-overlay">

            <div className="recent-modal">

                <div className="recent-modal-header">

                    <h2>Recent Interviews</h2>

                    <button onClick={onClose}>✕</button>

                </div>

                <div className="recent-modal-body">

                    {interviews.map((item, index) => (

                        <div
                            key={index}
                            className="recent-modal-item"
                        >

                            <div className="recent-modal-left">

    <div
        className="recent-role-icon"
        style={{
            background:
                item.role.includes("Game")
                    ? "#EEF9F2"
                    : item.role.includes("Java")
                    ? "#FFF4E8"
                    : item.role.includes("SQL")
                    ? "#EEF6FF"
                    : "#F3F0FF",

            color:
                item.role.includes("Game")
                    ? "#22C55E"
                    : item.role.includes("Java")
                    ? "#F97316"
                    : item.role.includes("SQL")
                    ? "#3B82F6"
                    : "#6D5DF6"
        }}
    >
        {getRoleIcon(item.role)}
    </div>

    <div>

        <h4>{item.role}</h4>

        <p>{formatDate(item.interviewDate)}</p>

    </div>

</div>

                            <span>

                                {Math.round(item.percentage)}%

                            </span>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    );

}

export default RecentInterviewsModal;