import { Trash, Pencil } from 'lucide-react';
import { formatDate } from "../utils/formatDate";
import { getDueDateStatus, getOverdueText } from "../utils/dueDateStatus";
import CustomSelect from "./CustomSelect";

const TaskCard = ({ id, title, description, priority, due_date, status, onDelete, onEdit, onStatusChange, onViewDetail }) => {
    const dueDateStatus = getDueDateStatus(due_date, status);

    const statusClassMap = {
        todo: '',
        inprogress: 'custom-select--inprogress',
        done: 'custom-select--done',
    };

    return (
        <div className={`task-card ${dueDateStatus === 'overdue' ? 'task-card-overdue' : ''} ${dueDateStatus === 'due-soon' ? 'task-card-due-soon' : ''}`} onClick={() => onViewDetail({ id, title, description, priority, due_date, status })}>
            <div className="task-card__header">
                <span className={`task-badge task-badge--${priority}`}>{priority}</span>
                {dueDateStatus === 'normal' && (
                    <span className="task-date">{formatDate(due_date)}</span>
                )}
                {dueDateStatus === 'overdue' && (
                    <span className="task-badge task-badge--overdue">{getOverdueText(due_date)}</span>
                )}
                {dueDateStatus === 'due-soon' && (
                    <span className="task-badge task-badge--due-soon">Sebentar lagi</span>
                )}
            </div>
            <h3 className={`task-card__title ${status === 'done' ? 'task-card__title--done' : ''}`}>{title}</h3>
            <p className={`task-card__desc line-clamp-3 ${status === 'done' ? 'task-card__desc--done' : ''}`}>{description}</p>
            <div className="task-card__footer">
                <CustomSelect
                    value={status}
                    onChange={(newStatus) => onStatusChange(id, newStatus)}
                    getTriggerClassName={(optionValue) => statusClassMap[optionValue]}
                    options={[
                        { value: 'todo', label: 'To Do' },
                        { value: 'inprogress', label: 'In Progress' },
                        { value: 'done', label: 'Done' },
                    ]}
                />
                <div className="task-actions">
                    <button className="btn-icon btn-delete" title="Delete" onClick={(e) => { e.stopPropagation(); onDelete(id); }}>
                        <Trash size={17} color="var(--accent)" />
                    </button>
                    <button
                        className="btn-icon btn-edit"
                        title="Edit"
                        onClick={(e) => { e.stopPropagation(); onEdit({ id, title, description, priority, due_date, status }); }}
                    >
                        <Pencil size={17} color="var(--text)" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TaskCard;