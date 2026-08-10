import "./../styles/quickactions.css";

import {
    HiOutlinePlayCircle,
    HiOutlineDocumentArrowUp,
    HiOutlineChartBar,
    HiOutlineBookmark
} from "react-icons/hi2";

import { useNavigate } from "react-router-dom";

function QuickActions() {

    const navigate = useNavigate();

    const actions = [

        {
            icon: <HiOutlinePlayCircle />,
            title: "Start Mock Interview",
            subtitle: "Practice with AI",
            path: "/interviews"
        },

        {
            icon: <HiOutlineDocumentArrowUp />,
            title: "Upload Resume",
            subtitle: "Get personalized questions",
            path: "/resume-review"
        },

        {
            icon: <HiOutlineChartBar />,
            title: "View Analytics",
            subtitle: "Track your performance",
            path: "/analytics"
        },

        {
            icon: <HiOutlineBookmark />,
            title: "Bookmarks",
            subtitle: "Review your saved questions",
            path: "/bookmarks"
        }

    ];

    return (

        <div className="quick-card">

            <h2>Quick Actions</h2>

            <div className="quick-grid">

                {actions.map((item, index) => (

                    <div
                        className="quick-item"
                        key={index}
                        onClick={() => navigate(item.path)}
                    >

                        <div className="quick-icon">

                            {item.icon}

                        </div>

                        <h4>
                            {item.title}
                        </h4>

                        <p>
                            {item.subtitle}
                        </p>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default QuickActions;