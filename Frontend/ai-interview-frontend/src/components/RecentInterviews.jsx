import "./../styles/recentinterviews.css";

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

function RecentInterviews({ interviews, onViewAll }) {

    function getDaysAgo(date) {

        const interviewDate = new Date(date);
        const today = new Date();

        const diffTime = today - interviewDate;

        const diffDays = Math.floor(
            diffTime / (1000 * 60 * 60 * 24)
        );

        if (diffDays === 0) return "Today";

        if (diffDays === 1) return "Yesterday";

        return `${diffDays} days ago`;

    }


    function getRoleIcon(role) {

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

    }


    return (

        <div className="recent-card">

            <div className="recent-header">

                <h2>Recent Interviews</h2>

                <button onClick={onViewAll}>
                    View all
                </button>

            </div>


            {!interviews || interviews.length === 0 ? (

                <div className="empty-state">

                    <h3>
                        No interviews yet
                    </h3>

                    <p>
                        Start your first mock interview and
                        your results will appear here.
                    </p>

                </div>

            ) : (

                interviews.map((item, index) => (

                    <div
                        key={index}
                        className="recent-item"
                    >

                        <div className="recent-left">

                            <div
                                className="recent-icon"
                                style={{
                                    background:
                                        item.role.includes("Game")
                                            ? "#EEF9F2"
                                            : item.role.includes("Java")
                                            ? "#FFF4E8"
                                            : item.role.includes("SQL")
                                            ? "#EEF6FF"
                                            : item.role.includes("Python")
                                            ? "#F8F4FF"
                                            : "#F3F0FF",

                                    color:
                                        item.role.includes("Game")
                                            ? "#22C55E"
                                            : item.role.includes("Java")
                                            ? "#F97316"
                                            : item.role.includes("SQL")
                                            ? "#3B82F6"
                                            : item.role.includes("Python")
                                            ? "#8B5CF6"
                                            : "#6D5DF6"
                                }}
                            >

                                {getRoleIcon(item.role)}

                            </div>


                            <div>

                                <h4>
                                    {item.role}
                                </h4>

                                <p>
                                    {getDaysAgo(item.interviewDate)}
                                </p>

                            </div>

                        </div>


                        <span
                            className="recent-score"
                            style={{
                                background:
                                    item.percentage >= 80
                                        ? "#DCFCE7"
                                        : item.percentage >= 50
                                        ? "#FEF3C7"
                                        : "#FEE2E2",

                                color:
                                    item.percentage >= 80
                                        ? "#15803D"
                                        : item.percentage >= 50
                                        ? "#B45309"
                                        : "#B91C1C"
                            }}
                        >

                            {Math.round(item.percentage)}%

                        </span>

                    </div>

                ))

            )}

        </div>

    );

}

export default RecentInterviews;