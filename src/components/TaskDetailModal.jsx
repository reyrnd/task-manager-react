import { taskConstants } from "../constants/taskConstants";
import { formatDate } from "../utils/formatDate";

const TaskDetailModal = ({ isOpen, onClose, task }) => {
    return (
        <div
            id="modal-overlay"
            className={`modal-overlay ${isOpen ? "is-open" : ""}`}
            aria-hidden={!isOpen}
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">

                <div className="modal-header">
                    {task && (
                        <h2 id="modal-title" className="modal-title">{task.title}</h2>
                    )}
                    {!task && (
                        <h2 id="modal-title" className="modal-title">Task Detail</h2>
                    )}
                    <button
                        id="btn-close-modal"
                        className="btn-close"
                        aria-label="Close modal"
                        onClick={onClose}
                    >
                        ✕
                    </button>
                </div>
                {task && (
                    <div className="task-detail-body">
                        <div className="task-detail-row">
                            <div className="task-detail-left">
                                <span className={`task-badge task-badge--${task.priority}`}>{task.priority}</span>
                                <span className={`task-status task-status--${task.status}`}>{taskConstants.STATUS_LABELS[task.status]}</span>
                            </div>
                            <div className="task-detail-right">
                                <span className="task-date">{formatDate(task.due_date)}</span>
                            </div>
                        </div>
                        <p className="task-detail-desc">{task.description}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaskDetailModal;