import "../styles/questioncard.css";
import { HelpCircle, Bookmark } from "lucide-react";

function QuestionCard({
    question,
    questionNumber,
    totalQuestions,
    onBookmark
}) {
  return (
    <section className="question-card">

  <div className="question-header">

    <div className="question-badge">

        <HelpCircle size={18} />

        <span>

            Question {questionNumber}

        </span>

    </div>

    <button
        className="bookmark-question-btn"
        onClick={onBookmark}
    >

        <Bookmark size={18} />

        Bookmark

    </button>

</div>

     <h2 className="question-title">
    {question.questionText}
</h2>

      <p className="question-description">
    Answer this question clearly and provide relevant examples wherever applicable.
</p>

    </section>
  );
}

export default QuestionCard;