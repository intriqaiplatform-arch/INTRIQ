import "../styles/exitInterviewModal.css";

function ExitInterviewModal({ onCancel, onExit }) {
    return (
        <div className="exit-modal-overlay">

            <div className="exit-modal">

                <h2>Leave Interview?</h2>

                <p>
                    Your interview is still in progress.
                    <br />
                    Are you sure you want to leave?
                </p>

                <div className="exit-modal-buttons">

                    <button
                        className="stay-btn"
                        onClick={onCancel}
                    >
                        Stay
                    </button>

                    <button
                        className="leave-btn"
                        onClick={onExit}
                    >
                        Exit Interview
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ExitInterviewModal;