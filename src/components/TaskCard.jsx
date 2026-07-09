const STATUS_LABELS = {
    todo: 'To Do',
    inprogress: 'In Progress',
    done: 'Done',
};

const TaskCard = ({ id, title, description, priority, due_date, status, onDelete, onDone }) => {

    const date = new Date(due_date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    const sts = STATUS_LABELS[status] || status;

    return (
        <div className="task-card">
            <div className="task-card__header">
                <span className={`task-badge task-badge--${priority}`}>{priority}</span>
                <span className="task-date">{date}</span>
            </div>
            <h3 className="task-card__title">{title}</h3>
            <p className="task-card__desc">{description}</p>
            <div className="task-card__footer">
                <span className={`task-status task-status--${status}`}>{sts}</span>
                <div className="task-actions">
                    <button className="btn-icon btn-delete" title="Delete" onClick={() => onDelete(id)}>🗑️</button>
                    <button className="btn-icon btn-done" title="Done" onClick={() => onDone(id)}>✔️</button>
                </div>
            </div>
        </div>
    );
}

export default TaskCard;