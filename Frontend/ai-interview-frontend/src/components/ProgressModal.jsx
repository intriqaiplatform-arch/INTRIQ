import "../styles/ProgressModal.css";

function ProgressModal({ progress, onClose }) {

    return (

        <div className="modal-overlay">

            <div className="progress-modal">

                <div className="progress-modal-header">

                    <h2>All Progress</h2>

                    <button onClick={onClose}>✕</button>

                </div>

                <div className="progress-modal-body">

                    {progress.map((item, index) => (

                        <div
                            key={index}
                            className="progress-item"
                        >

                            <span>{item.role}</span>

                            <div className="progress-right">

                                <div className="progress-bar">

                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${Math.round(item.progress)}%`
                                        }}
                                    ></div>

                                </div>

                                <span>
                                    {Math.round(item.progress)}%
                                </span>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    );

}

export default ProgressModal;