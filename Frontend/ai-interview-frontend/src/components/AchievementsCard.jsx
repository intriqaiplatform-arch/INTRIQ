import "./../styles/achievementsCard.css";

function AchievementsCard({ achievements }) {

    return (

        <div className="achievements-card">

            <h2>Achievements</h2>

            <div className="achievement-grid">

                {

                    achievements.map((achievement, index) => (

                        <div

                            key={index}

                            className={
                                achievement.unlocked
                                    ? "achievement unlocked"
                                    : "achievement locked"
                            }

                        >

                            <h3>{achievement.title}</h3>

                            <p>{achievement.description}</p>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default AchievementsCard;