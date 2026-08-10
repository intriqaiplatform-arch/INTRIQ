import "../styles/bottomnavigation.css";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";

function BottomNavigation({
  currentQuestion,
  totalQuestions,
  onNext,
  onPrevious,
  onSubmit,
  disabled
}) {
  return (
    <section className="bottom-navigation">

      <button
  className="nav-btn previous-btn"
  onClick={onPrevious}
  disabled={currentQuestion === 0 || disabled}
>
  <ArrowLeft size={20} />
  Previous
</button>

     <div className="navigation-center">
  Question {currentQuestion + 1} of {totalQuestions}
</div>

      <div className="navigation-right">

        <button
  className="nav-btn next-btn"
  onClick={onNext}
 disabled={currentQuestion === totalQuestions - 1 || disabled}
>
  Next
  <ArrowRight size={20} />
</button>

      <button
    className="submit-btn"
    onClick={onSubmit}
    disabled={disabled}
>
    <Send size={18} />
    Submit Interview
</button>

      </div>

    </section>
  );
}

export default BottomNavigation;