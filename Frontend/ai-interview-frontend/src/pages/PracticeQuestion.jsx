import "../styles/practicequestion.css";

import { useLocation } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getPracticeFeedback } from "../services/practiceService";
import { toast } from "react-toastify";
import { HiArrowLeft } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
function PracticeQuestion(){
const { token } = useAuth();
const navigate = useNavigate();
const [answer, setAnswer] = useState("");

const [feedback, setFeedback] = useState("");

const [loading, setLoading] = useState(false);
    const { state } = useLocation();

    const bookmark = state?.bookmark;

    if(!bookmark){

        return <h1>No bookmark found.</h1>;

    }

    return(

        <div className="practice-page">

            <div className="practice-card">
<button

    className="back-btn"

    onClick={() => navigate("/bookmarks")}

>

    <HiArrowLeft />

    Back to Bookmarks

</button>
                <h1>Practice Question</h1>

                <div className="practice-question">

                    {bookmark.question}

                </div>

                <div className="practice-meta">

                    <div className="meta-box">

                        <span className="meta-title">

                            Role

                        </span>

                        <span className="meta-value">

                            {bookmark.role}

                        </span>

                    </div>

                    <div className="meta-box">

                        <span className="meta-title">

                            Difficulty

                        </span>

                        <span className="meta-value">

                            {bookmark.difficulty}

                        </span>

                    </div>

                </div>

                <textarea

    className="answer-box"

    value={answer}

    onChange={(e)=>setAnswer(e.target.value)}

    placeholder="Write your answer here..."

/>
<button

    className="feedback-btn"

    disabled={loading}

    onClick={async()=>{

        if(answer.trim()===""){

            toast.error("Please write an answer first.");

            return;

        }

        try{

            setLoading(true);

            const result = await getPracticeFeedback(

                bookmark.question,

                answer,

                token

            );

            setFeedback(result);

        }

        catch(error){

            console.error(error);

            toast.error("Failed to get AI feedback.");

        }

        finally{

            setLoading(false);

        }

    }}

>

    {

        loading

        ?

        "Analyzing..."

        :

        "🤖 Get AI Feedback"

    }

</button>
{

feedback && (

<div className="feedback-card">

    <h2>

        🤖 AI Feedback

    </h2>

    <pre>

        {feedback}

    </pre>

</div>

)

}
            </div>

        </div>

    );

}

export default PracticeQuestion;