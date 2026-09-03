import { ArrowsCounterClockwiseIcon } from "@phosphor-icons/react"
import { formatDate } from "../utils/formatDate";
import { taskConstants } from "../constants/taskConstants";

const ArchivedTaskCard = ({ id, title, description, priority, deleted_at, status, onRestore }) => {
    const date = formatDate(deleted_at);

    return (
        <div className="task-card task-card--archived">
            <div className="task-card__header">
                <span className={`task-badge task-badge--${priority}`}>{priority}</span>
                <span className="task-date">{date}</span>
            </div>
            <h3 className="task-card__title">{title}</h3>
            <p className="task-card__desc line-clamp-3">{description}</p>
            <div className="task-card__footer">
                <div className={`status-archived task-status--${status}`}>{taskConstants.STATUS_LABELS[status]}</div>
                <div className="task-actions">
                    <button
                        className="btn-icon btn-restore"
                        title="Restore"
                        onClick={() => onRestore(id)}
                    >
                        <ArrowsCounterClockwiseIcon size={20} color="var(--text)" weight="duotone" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ArchivedTaskCard;