import "../styles/interviewpage.css";

import InterviewHeader from "../components/InterviewHeader";
import InterviewProgressCard from "../components/InterviewProgressCard";
import QuestionCard from "../components/QuestionCard";
import AnswerCard from "../components/AnswerCard";
import BottomNavigation from "../components/BottomNavigation";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import TimeUpModal from "../components/TimeUpModal";
import { getQuestions } from "../services/questionService";
import SubmitInterviewModal from "../components/SubmitInterviewModal";
import {
    getRemainingTime,
    finishInterview
} from "../services/interviewService";
import { saveBookmark } from "../services/bookmarkService";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import ExitInterviewModal from "../components/ExitInterviewModal";
import { toast } from "react-toastify";

function InterviewPage() {
 const navigate = useNavigate();
const { token } = useAuth();
    const { interviewId } = useParams();

    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [showExitModal, setShowExitModal] = useState(false);
    const [showTimeUpModal, setShowTimeUpModal] = useState(false);
    const [showSubmitModal, setShowSubmitModal] = useState(false);
    useEffect(() => {
    console.log("showSubmitModal =", showSubmitModal);
}, [showSubmitModal]);
    const handleNext = () => {

    if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
    }

};

const handlePrevious = () => {

    if (currentQuestion > 0) {
        setCurrentQuestion(currentQuestion - 1);
    }

};
    const [remainingSeconds, setRemainingSeconds] = useState(null);
    const [interviewFinished, setInterviewFinished] = useState(false);
const [isSavingAnswer, setIsSavingAnswer] = useState(false);
    const loadQuestions = async () => {

    try {

        console.log("Interview ID:", interviewId);

        const data = await getQuestions(interviewId);

        console.log("API Response:", data);

        setQuestions(data);

        console.log("Questions loaded successfully");

    } catch (error) {

        console.error("Error:", error);

    }

};
const handleSubmitInterview = async () => {

    try {

        await finishInterview(interviewId);

        setInterviewFinished(true);

        setShowSubmitModal(false);

        navigate(`/results/${interviewId}`);

    } catch (error) {

        console.error(error);

        alert("Failed to submit interview.");

    }

};
const handleBookmark = async () => {

    try {

        const user = JSON.parse(

            sessionStorage.getItem("user") ||

            localStorage.getItem("user")

        );

        await saveBookmark(

            {

                userId: user.id,

                question: questions[currentQuestion].questionText,

                role: questions[currentQuestion].role,

                difficulty: questions[currentQuestion].difficulty

            },

            token

        );

        toast.success("⭐ Question added to bookmarks!");

    }

    catch (error) {

        console.error(error);

        toast.error("Failed to save bookmark.");

    }

};
const loadTimer = async () => {

    try {

        const data = await getRemainingTime(interviewId);

        console.log("Timer Response:", data);

        setRemainingSeconds(data.remainingSeconds);

    } catch (error) {

        console.error("Timer Error:", error);

    }

};

   useEffect(() => {

    loadQuestions();
    loadTimer();

}, [interviewId]);
useEffect(() => {
if (remainingSeconds === null) {
    return;
}
    if (interviewFinished) {
        return;
    }

    if (remainingSeconds <= 0) {

        const autoSubmit = async () => {

            try {

                setInterviewFinished(true);

                await finishInterview(interviewId);

                setShowTimeUpModal(true);

            } catch (error) {

                console.error(error);

                alert("Failed to submit interview.");

            }

        };

        autoSubmit();

        return;

    }

    const interval = setInterval(() => {

        setRemainingSeconds(prev => prev - 1);

    }, 1000);

    return () => clearInterval(interval);

}, [remainingSeconds, interviewFinished, interviewId]);
useEffect(() => {

    // Add current page to history
    window.history.pushState(null, "", window.location.href);

    const handleBackButton = () => {

        // Open your custom modal
        setShowExitModal(true);

        // Keep the user on the interview page
        window.history.pushState(null, "", window.location.href);

    };

    window.addEventListener("popstate", handleBackButton);

    return () => {

        window.removeEventListener("popstate", handleBackButton);

    };

}, []);

    return (

        <div className="interview-page">

           <InterviewHeader remainingSeconds={remainingSeconds} />
           <div style={{ display: "flex", justifyContent: "flex-end", margin: "20px" }}>
    <button
        className="exit-interview-btn"
        onClick={() => setShowExitModal(true)}
    >
        Exit Interview
    </button>
</div>

            <InterviewProgressCard
    currentQuestion={currentQuestion}
    totalQuestions={questions.length}
    role={questions.length > 0 ? questions[0].role : ""}
    difficulty={questions.length > 0 ? questions[0].difficulty : ""}
    duration={questions.length > 0 ? questions[0].duration : 0}
/>

          {questions.length > 0 && (
    <QuestionCard
    question={questions[currentQuestion]}
    questionNumber={currentQuestion + 1}
    totalQuestions={questions.length}
    onBookmark={handleBookmark}
/>
)}
            <AnswerCard
    question={questions[currentQuestion]}
    disabled={interviewFinished}
    onSavingChange={setIsSavingAnswer}
/>
<BottomNavigation
    currentQuestion={currentQuestion}
    totalQuestions={questions.length}
    onNext={handleNext}
    onPrevious={handlePrevious}
    onSubmit={() => setShowSubmitModal(true)}
    disabled={interviewFinished || isSavingAnswer}
/>
{showExitModal && (
    <ExitInterviewModal
        onCancel={() => setShowExitModal(false)}
        onExit={() => {
            setShowExitModal(false);
            navigate("/interviews", { replace: true });
        }}
    />
)}
{showTimeUpModal && (

    <TimeUpModal
        onContinue={() => {

            setShowTimeUpModal(false);

            navigate("/interviews", { replace: true });

        }}
    />

)}
{showSubmitModal && (
    <SubmitInterviewModal
        onCancel={() => setShowSubmitModal(false)}
        onSubmit={handleSubmitInterview}
    />
)}
        </div>

    );

}

export default InterviewPage;