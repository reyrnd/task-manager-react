const STATUS_LABELS = {
    todo: 'To Do',
    inprogress: 'In Progress',
    done: 'Done',
};

const TaskCard = ({ id, title, description, priority, due_date, status, onDelete, onEdit, onStatusChange }) => {
    const date = new Date(due_date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });

    return (
        <div className="task-card">
            <div className="task-card__header">
                <span className={`task-badge task-badge--${priority}`}>{priority}</span>
                <span className="task-date">{date}</span>
            </div>
            <h3 className="task-card__title">{title}</h3>
            <p className="task-card__desc">{description}</p>
            <div className="task-card__footer">
                <select 
                    className={`status-select task-status--${status}`} 
                    value={status} 
                    onChange={(e) => onStatusChange(id, e.target.value)}
                >
                    <option value="todo">To Do</option>
                    <option value="inprogress">In Progress</option>
                    <option value="done">Done</option>
                </select>
                <div className="task-actions">
                    <button className="btn-icon btn-delete" title="Delete" onClick={() => onDelete(id)}>🗑️</button>
                    <button 
                        className="btn-icon btn-edit"
                        title="Edit"
                        onClick={() => onEdit({id, title, description, priority, due_date, status})}
                    >
                        ✏️
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TaskCard;