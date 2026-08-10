import "./../styles/strengthCard.css";

function StrengthCard({ title, items = [], type }) {

    return (

        <div className="strength-card">

            <h2>{title}</h2>

            <div className="strength-list">

                {

                    items.map((item, index) => (

                        <div
                            key={index}
                            className={
                                type === "strength"
                                    ? "strength-item"
                                    : "weakness-item"
                            }
                        >

                            <span>

                                {
                                    type === "strength"
                                        ? "✔"
                                        : "⚠"
                                }

                            </span>

                            <p>{item}</p>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default StrengthCard;