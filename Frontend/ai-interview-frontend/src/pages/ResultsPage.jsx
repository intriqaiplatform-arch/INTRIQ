import "../styles/resultspage.css";

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getResults } from "../services/answerService";
import { getInterviewSummary } from "../services/interviewService";

function ResultsPage() {

    const { interviewId } = useParams();

    const navigate = useNavigate();

    const [results, setResults] = useState([]);
    const [summary, setSummary] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadResults();

    }, []);

    const loadResults = async () => {

        try {

           const summaryData = await getInterviewSummary(interviewId);

const answersData = await getResults(interviewId);

setSummary(summaryData);

setResults(answersData);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return <h2>Loading Results...</h2>;

    }

    return (

        <div className="results-page">

            <h1>Interview Results</h1>
            {summary && (

    <div className="summary-card">

        <div className="summary-item">

            <h3>Overall Score</h3>

            <span>{summary.score}</span>

        </div>

        <div className="summary-item">

            <h3>Correct Answers</h3>

            <span>{summary.correctAnswers}</span>

        </div>

        <div className="summary-item">

            <h3>Wrong Answers</h3>

            <span>{summary.wrongAnswers}</span>

        </div>

        <div className="summary-item">

            <h3>Percentage</h3>

            <span>{summary.percentage}%</span>

        </div>

    </div>

)}

            {results.map((result, index) => (

                <div className="result-card" key={index}>

                    <h2>
                        Question {index + 1}
                    </h2>

                    <p>
                        <strong>Question:</strong>
                        <br />
                        {result.question}
                    </p>

                    <p>
                        <strong>Your Answer:</strong>
                        <br />
                        {result.answer}
                    </p>

                    <p>
                        <strong>Score:</strong>
                        {" "}
                        {result.score}/10
                    </p>

                    <p>
                        <strong>Feedback:</strong>
                        <br />
                        {result.feedback}
                    </p>

                </div>

            ))}

            <button
                className="dashboard-btn"
                onClick={() => navigate("/dashboard")}
            >
                Back to Dashboard
            </button>

        </div>

    );

}

export default ResultsPage;