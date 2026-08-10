import "../styles/Interviewheader.css";
import { Sparkles, Clock3 } from "lucide-react";

function InterviewHeader({ remainingSeconds }) {
    const formatTime = (seconds) => {

    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

};
  return (
    <header className="interview-header">

      <div className="header-left">

        <div className="logo-container">
          <div className="logo-box">
            <Sparkles size={30} strokeWidth={2.5} />
          </div>
        </div>

        <div className="header-title">

          <h1>AI Interview</h1>

          <p>Java Developer Interview</p>

        </div>

      </div>

      <div className="header-right">

        <div className="live-card">

          <span className="live-dot"></span>

          <span>Live Interview</span>

        </div>

        <div className="timer-card">

          <div className="timer-icon">

            <Clock3 size={26} />

          </div>

          <div className="timer-info">

            <h2>{formatTime(remainingSeconds)}</h2>

            <p>Time Remaining</p>

          </div>

        </div>

      </div>

    </header>
  );
}

export default InterviewHeader;