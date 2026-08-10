import "./../styles/suggestionCard.css";

import { HiOutlineLightBulb } from "react-icons/hi2";

function SuggestionCard({ suggestions = [] }) {

    return (

        <div className="suggestion-card">

            <div className="suggestion-header">

                <HiOutlineLightBulb />

                <h2>AI Suggestions</h2>

            </div>

            <div className="suggestion-list">

                {

                    suggestions.map((item, index) => (

                        <div
                            key={index}
                            className="suggestion-item"
                        >

                            <span>💡</span>

                            <p>{item}</p>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default SuggestionCard;