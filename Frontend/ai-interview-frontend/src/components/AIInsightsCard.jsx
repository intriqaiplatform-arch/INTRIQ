import "./../styles/aiInsightsCard.css";

import { HiOutlineSparkles } from "react-icons/hi2";

function AIInsightsCard({ insights }) {

    return (

        <div className="insights-card">

            <div className="insights-header">

                <HiOutlineSparkles />

                <h2>AI Performance Insights</h2>

            </div>

            <div className="insights-list">

                {

                    insights.map((item, index) => (

                        <div
                            key={index}
                            className="insight-item"
                        >

                            <span>✨</span>

                            <p>{item}</p>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default AIInsightsCard;