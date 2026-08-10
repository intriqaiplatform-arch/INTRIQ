import "../styles/timeupmodal.css";
import { Clock3 } from "lucide-react";

function TimeUpModal({ onContinue }) {

    return (

        <div className="modal-overlay">

            <div className="modal-card">

                <Clock3 size={60} className="timeup-icon" />

                <h2>Time's Up!</h2>

                <p>
                    Your interview time has ended.
                </p>

                <p>
                    Your answers have been submitted successfully.
                </p>

                <button
                    className="modal-confirm-btn"
                    onClick={onContinue}
                >
                    Continue
                </button>

            </div>

        </div>

    );

}

export default TimeUpModal;