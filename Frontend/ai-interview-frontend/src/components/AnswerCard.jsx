import "../styles/answercard.css";
import { Mic, Trash2, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import {
    submitAnswer,
    getAnswer
} from "../services/answerService";
function AnswerCard({ question, disabled, onSavingChange }) {
  const [answer, setAnswer] = useState("");
  useEffect(() => {
    setAnswer("");
    setSaveStatus("Auto Saved");
}, [question?.id]);
const [saveStatus, setSaveStatus] = useState("Auto Saved");
const [isSaving, setIsSaving] = useState(false);
const [isListening, setIsListening] = useState(false);
useEffect(() => {

    if (!question) return;

    if (answer.trim() === "") return;

    const timer = setTimeout(async () => {

        try {
setSaveStatus("Saving...");

setIsSaving(true);

if (onSavingChange) {
    onSavingChange(true);
}

            await submitAnswer({
                questionId: question.id,
                answerText: answer
            });

            setSaveStatus("All Changes Saved");

setIsSaving(false);

if (onSavingChange) {
    onSavingChange(false);
}

        } catch (error) {

            console.error(error);
          setSaveStatus("Save Failed");

setIsSaving(false);

if (onSavingChange) {
    onSavingChange(false);
}

        }

    }, 3000);

    return () => clearTimeout(timer);

}, [answer, question]);
useEffect(() => {

    if (!question) return;
    if (disabled) return;

    const loadAnswer = async () => {

        try {

            const savedAnswer = await getAnswer(question.id);
            
            setAnswer(savedAnswer);

        } catch (error) {

            console.error(error);

        }

    };

    loadAnswer();

}, [question]);
const startVoiceRecognition = () => {

    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Speech Recognition is not supported in this browser.");
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    setIsListening(true);

    recognition.start();

    recognition.onresult = (event) => {

        const transcript = event.results[0][0].transcript;

        setAnswer((prev) =>
            prev ? prev + " " + transcript : transcript
        );

    };

    recognition.onend = () => {
        setIsListening(false);
    };

    recognition.onerror = () => {
        setIsListening(false);
    };

};
  return (
    <section className="answer-card">

      <div className="answer-header">

        <div>
          <h2>Your Answer</h2>
          <p>Write your answer clearly and explain your reasoning.</p>
        </div>

        <div className="save-status">
          <CheckCircle2 size={18} />
          <span>{saveStatus}</span>
        </div>

      </div>

      <textarea
    className="answer-textarea"
    placeholder="Start typing your answer here..."
    value={answer}
    onChange={(e) => setAnswer(e.target.value)}
    disabled={disabled}
></textarea>
<p
    style={{
        marginTop: "12px",
        color: isSaving ? "#f59e0b" : "#16a34a",
        fontSize: "14px",
        fontWeight: "500"
    }}
>
    {isSaving
        ? "⏳ Saving your answer... Please wait."
        : "✅ Your answer has been saved automatically."}
</p>
      <div className="answer-footer">

        <div className="character-count">
         {answer.length} / 5000 Characters
        </div>

        <div className="answer-actions">

<button
    className="voice-btn"
    onClick={startVoiceRecognition}
    disabled={disabled}
>
    <Mic size={18} />
    {isListening ? "Listening..." : "Voice Answer"}
</button>

          <button
    className="clear-btn"
    onClick={() => setAnswer("")}
    disabled={disabled}
>
    <Trash2 size={18} />
    Clear
</button>

        </div>

      </div>

    </section>
  );
}

export default AnswerCard;