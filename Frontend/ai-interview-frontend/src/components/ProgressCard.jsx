import "./../styles/progresscard.css";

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

import {
    Coffee,
    Gamepad2,
    Database,
    Brain
} from "lucide-react";

function ProgressCard({ progress, onViewAll }) {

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


    const skills = (progress || []).map((item) => ({

        icon: getRoleIcon(item.role),

        name: item.role,

        progress: Math.round(item.progress),

        color: "#6D5DF6",

        iconBg:
            item.role.includes("Game")
                ? "#EAFBF3"
                : item.role.includes("Java")
                ? "#FFF4E8"
                : item.role.includes("SQL")
                ? "#EEF6FF"
                : item.role.includes("Python")
                ? "#F8F4FF"
                : "#F3F0FF",

        iconColor:
            item.role.includes("Game")
                ? "#22C55E"
                : item.role.includes("Java")
                ? "#F97316"
                : item.role.includes("SQL")
                ? "#3B82F6"
                : item.role.includes("Python")
                ? "#8B5CF6"
                : "#6D5DF6"

    }));


    return (

        <div className="progress-card">

            <div className="progress-header">

                <h2>Your Progress</h2>

                <button onClick={onViewAll}>
                    View all
                </button>

            </div>


            {skills.length === 0 ? (

                <div className="empty-state">

                    <h3>
                        Your journey starts here 🚀
                    </h3>

                    <p>
                        Complete your first interview to start
                        tracking your progress.
                    </p>

                </div>

            ) : (

                skills.map((skill, index) => (

                    <div
    key={index}
    className="progress-item"
>

    <div className="progress-left">

        <div
            className="progress-icon"
            style={{
                background: skill.iconBg,
                color: skill.iconColor
            }}
        >
            {skill.icon}
        </div>

        <span>
            {skill.name}
        </span>

    </div>


    <div className="progress-right">

        <div className="progress-bar">

            <div
                className="progress-fill"
                style={{
                    width: `${skill.progress}%`,
                    background: skill.color
                }}
            ></div>

        </div>

        <span>
            {skill.progress}%
        </span>

    </div>

</div>

                ))

            )}

        </div>

    );

}

export default ProgressCard;