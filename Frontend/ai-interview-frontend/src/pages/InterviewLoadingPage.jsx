import "../styles/interviewloading.css";

import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { generateQuestions } from "../services/questionService";
import { startInterview } from "../services/interviewService";

function InterviewLoadingPage() {

    const navigate = useNavigate();
    const { interviewId } = useParams();

    useEffect(() => {

        const prepareInterview = async () => {

            try {

               await generateQuestions(interviewId);

await startInterview(interviewId);

navigate(`/interview/${interviewId}`, { replace: true });

            } catch (error) {

                console.error(error);

                alert("Failed to generate interview questions.");

            }

        };

        prepareInterview();

    }, [interviewId, navigate]);

    return (

        <div className="loading-page">

            <div className="loading-card">

                <div className="loader"></div>

                <h1>Preparing Your Interview</h1>

                <p>Please wait while we generate your AI interview questions...</p>

            </div>

        </div>

    );
}

export default InterviewLoadingPage;