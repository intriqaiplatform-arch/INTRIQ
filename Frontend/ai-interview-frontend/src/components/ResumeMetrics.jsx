import "./../styles/resumeMetrics.css";

import {
    HiOutlineDocumentCheck,
    HiOutlineLanguage,
    HiOutlineSparkles,
    HiOutlineMagnifyingGlass
} from "react-icons/hi2";

function ResumeMetrics({ review }) {

    const metrics = [

        {
            title: "ATS Score",
            value: review.atsScore,
            icon: <HiOutlineDocumentCheck />,
            color: "#6D5DF6"
        },

        {
            title: "Grammar",
            value: review.grammarScore,
            icon: <HiOutlineLanguage />,
            color: "#22C55E"
        },

        {
            title: "Formatting",
            value: review.formattingScore,
            icon: <HiOutlineSparkles />,
            color: "#F59E0B"
        },

        {
            title: "Keywords",
            value: review.keywordScore ?? review.atsScore,
            icon: <HiOutlineMagnifyingGlass />,
            color: "#3B82F6"
        }

    ];

    return (

        <div className="metrics-grid">

            {

                metrics.map((metric, index) => (

                    <div
                        key={index}
                        className="metric-card"
                    >

                        <div
                            className="metric-icon"
                            style={{
                                background: metric.color
                            }}
                        >
                            {metric.icon}
                        </div>

                        <h3>{metric.title}</h3>

                     <h1>{metric.value * 10}%</h1>

                    </div>

                ))

            }

        </div>

    );

}

export default ResumeMetrics;