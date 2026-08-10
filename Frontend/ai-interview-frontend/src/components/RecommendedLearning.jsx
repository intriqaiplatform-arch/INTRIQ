import "./../styles/recommendedlearning.css";

function RecommendedLearning({ recommendations }) {

    return (

        <div className="recommend-card">

            <h2>Recommended Learning</h2>

            {recommendations.length === 0 ? (

                <div className="course-item">

                    <div className="course-dot"></div>

                    <span>
                        Complete an interview to get personalized recommendations.
                    </span>

                </div>

            ) : (

                recommendations.map((item, index) => (

                    <div
                        className="course-item"
                        key={index}
                    >

                        <div className="course-dot"></div>

                        <span>
                            {item.title}
                        </span>

                    </div>

                ))

            )}

        </div>

    );

}

export default RecommendedLearning;