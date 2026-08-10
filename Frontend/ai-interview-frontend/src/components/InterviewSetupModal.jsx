import { useState } from "react";
import "../styles/interviewSetupModal.css";
import { createInterview } from "../services/interviewService";
function InterviewSetupModal({ interview, onClose, onStart }) {

    const [experience, setExperience] = useState("Fresher");
    const [difficulty, setDifficulty] = useState("Medium");
    const [duration, setDuration] = useState(30);
    const [questionCount, setQuestionCount] = useState(10);
  const [interviewType, setInterviewType] = useState(
    interview.interviewTypes[0]
);

    if (!interview) return null;

    return (
        <div className="modal-overlay">

            <div className="setup-modal">

                <h2>Start Interview</h2>

                <div className="setup-group">
                    <label>Role</label>
                    <input
                        type="text"
                        value={interview.title}
                        readOnly
                    />
                </div>

                <div className="setup-group">

                    <label>Experience</label>

                    <select
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                    >
                        <option>Fresher</option>
                        <option>Experienced</option>
                    </select>

                </div>

                <div className="setup-group">

                    <label>Difficulty</label>

                    <select
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                    >
                        <option>Easy</option>
                        <option>Medium</option>
                        <option>Hard</option>
                    </select>

                </div>

                <div className="setup-group">

                    <label>Duration</label>

                    <select
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                    >
                        <option value={15}>15 Minutes</option>
                        <option value={30}>30 Minutes</option>
                        <option value={45}>45 Minutes</option>
                        <option value={60}>60 Minutes</option>
                    </select>

                </div>
                <div className="setup-group">

    <label>Number of Questions</label>

    <select
        value={questionCount}
        onChange={(e) => setQuestionCount(Number(e.target.value))}
    >
        <option value={5}>5 Questions</option>
        <option value={10}>10 Questions</option>
        <option value={15}>15 Questions</option>
        <option value={20}>20 Questions</option>
    </select>

</div>

                <div className="setup-group">

                    <label>Interview Type</label>

                   <select
    value={interviewType}
    onChange={(e) => setInterviewType(e.target.value)}
>
    {interview.interviewTypes.map((type) => (
        <option
            key={type}
            value={type}
        >
            {type}
        </option>
    ))}
</select>
    

                </div>

                <div className="modal-buttons">

                    <button
                        className="cancel-btn"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                  <button
    className="start-btn"
    onClick={async () => {

        try {

            const storedUser = JSON.parse(
                localStorage.getItem("user") ||
                sessionStorage.getItem("user")
            );

            const response = await createInterview({

                role: interview.title,
                experience,
                difficulty,
                duration: Number(duration),
                questionCount,
                interviewType,
                userId: storedUser.id

            });
localStorage.setItem("lastInterview", interview.title);
            onStart(response);

        } catch (error) {

    console.error("Full Error:", error);

    if (error.response) {
        console.log("Status Code:", error.response.status);
        console.log("Response Data:", error.response.data);
    }

    alert("Failed to create interview");

}

    }}
>
    Start Interview
</button>

                </div>

            </div>

        </div>
    );
}

export default InterviewSetupModal;