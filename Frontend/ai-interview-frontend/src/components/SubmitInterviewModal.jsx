import "../styles/SubmitInterviewModal.css";

function SubmitInterviewModal({ onCancel, onSubmit }) {
    return (
        <div className="modal-overlay">
            <div className="modal-box">

                <h2>Submit Interview?</h2>

                <p>
                    Are you sure you want to submit your interview?
                    <br />
                    You won't be able to change your answers after submission.
                </p>

                <div className="modal-buttons">

                    <button
                        className="cancel-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        className="submit-btn"
                        onClick={onSubmit}
                    >
                        Submit
                    </button>

                </div>

            </div>
        </div>
    );
}

export default SubmitInterviewModal;