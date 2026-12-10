import "./../styles/resumeScoreCard.css";

function ResumeScoreCard({ score }) {

    function getStatus() {

        if (score >= 85) return "Excellent";
        if (score >= 70) return "Good";
        if (score >= 50) return "Average";

        return "Needs Improvement";
    }

    function getColor() {

        if (score >= 85) return "#22C55E";
        if (score >= 70) return "#3B82F6";
        if (score >= 50) return "#F59E0B";

        return "#EF4444";
    }

    return (

        <div className="resume-score-card">

            <div
                className="score-circle"
                style={{
                    background: `conic-gradient(
                       ${getColor()} ${(score / 100) * 360}deg,
                        #ECECFF 0deg
                    )`
                }}
            >

                <div className="score-inner">

                    <h1>{score}</h1>

                    <span>/100</span>

                </div>

            </div>

            <h2>Overall Resume Score</h2>

            <p
                style={{
                    color: getColor()
                }}
            >
                {getStatus()}
            </p>

        </div>

    );

}

export default ResumeScoreCard;