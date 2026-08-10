import "./../styles/skillsCard.css";

function SkillsCard({ title, skills = [], type }) {

    return (

        <div className="skills-card">

            <h2>{title}</h2>

            <div className="skills-list">

                {

                    skills.map((skill, index) => (

                        <span
                            key={index}
                            className={
                                type === "found"
                                    ? "skill-found"
                                    : "skill-missing"
                            }
                        >

                            {

                                type === "found"

                                    ? "✓"

                                    : "✕"

                            }

                            {" "}

                            {skill}

                        </span>

                    ))

                }

            </div>

        </div>

    );

}

export default SkillsCard;