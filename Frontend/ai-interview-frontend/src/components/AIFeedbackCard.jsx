import "./../styles/aiFeedbackCard.css";

import {
    HiOutlineSparkles,
    HiOutlineCheckCircle,
    HiOutlineExclamationTriangle
} from "react-icons/hi2";

function AIFeedbackCard({ feedback }) {

    return (

        <div className="ai-card">

            <div className="ai-header">

                <HiOutlineSparkles size={26} />

                <h2>AI Performance Analysis</h2>

            </div>

            {

                feedback.map((item, index) => (

                    <div
                        key={index}
                        className="ai-item"
                    >

                        {

                            index < 2

                                ?

                                <HiOutlineCheckCircle
                                    className="good"
                                    size={22}
                                />

                                :

                                <HiOutlineExclamationTriangle
                                    className="warn"
                                    size={22}
                                />

                        }

                        <p>{item}</p>

                    </div>

                ))

            }

        </div>

    );

}

export default AIFeedbackCard;