import "../styles/interviewprogresscard.css";

function InterviewProgressCard({
    currentQuestion,
    totalQuestions,
    role,
    difficulty,
    duration
}) {
  const progress =
    Math.round(((currentQuestion + 1) / totalQuestions) * 100);
    const estimatedTime =
    totalQuestions > 0
        ? Math.ceil(duration / totalQuestions)
        : 0;
  return (
    <section className="interview-progress-card">

      <div className="progress-top">

        <div>

          <h2>
    Question {currentQuestion + 1} of {totalQuestions}
</h2>

          <p>{role} Interview</p>

        </div>

        <span className="progress-percent">
          {progress}%
        </span>

      </div>

      <div className="progress-bar">

        <div
    className="progress-fill"
    style={{ width: `${progress}%` }}
></div>

      </div>

      <div className="progress-bottom">

        <div className="progress-info">

          <h4>Estimated Time</h4>

          <p>{estimatedTime} min</p>

        </div>

        <div className="progress-info">

          <h4>Difficulty</h4>

          <p>{difficulty}</p>

        </div>

        <div className="progress-info">

          <h4>Category</h4>

          <p>{role}</p>

        </div>

      </div>

    </section>
  );
}

export default InterviewProgressCard;