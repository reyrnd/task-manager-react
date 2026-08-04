import { useState, useEffect } from "react";

const emptyForm = {
    title: '',
    description: '',
    priority: 'medium',
    due_date: '',
    status: 'todo',
};

const TaskForm = ({ onSubmit, closeModal, isModalOpen, editingTask }) => {
    const [form, setForm] = useState(emptyForm);
    const todayStr = new Date().toISOString().split('T')[0];

    useEffect(() => {
        if (!isModalOpen) {
            setForm(emptyForm);
        } else if (editingTask) {
            setForm({
                title: editingTask.title,
                description: editingTask.description,
                priority: editingTask.priority,
                due_date: editingTask.due_date.split('T')[0],
                status: editingTask.status,
            });
        }
    }, [isModalOpen, editingTask]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.title || !form.description || !form.due_date) return;

        onSubmit(form);
    }

    return (
        <form id="task-form" className="task-form" onSubmit={handleSubmit}>

            <div className="form-group">
                <label htmlFor="input-title" className="form-label">Task Title</label>
                <input
                    type="text"
                    id="input-title"
                    name="title"
                    className="form-input"
                    placeholder="e.g. Design landing page…"
                    value={form.title}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="input-desc" className="form-label">Description</label>
                <textarea
                    id="input-desc"
                    name="description"
                    className="form-input form-textarea"
                    placeholder="Optional details about this task…"
                    rows="3"
                    value={form.description}
                    onChange={handleChange}
                    required
                >
                </textarea>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="input-priority" className="form-label">Priority</label>
                    <select id="input-priority" name="priority" className="form-input form-select" value={form.priority} onChange={handleChange}>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="input-due" className="form-label">Due Date</label>
                    <input type="date" id="input-due" name="due_date" className="form-input" value={form.due_date} onChange={handleChange} min={todayStr} required />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="input-status" className="form-label">Status</label>
                <select id="input-status" name="status" className="form-input form-select" value={form.status} onChange={handleChange}>
                    <option value="todo">To Do</option>
                    <option value="inprogress">In Progress</option>
                    <option value="done">Done</option>
                </select>
            </div>

            <div className="form-actions">
                <button type="button" id="btn-cancel" className="btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn-primary">{editingTask ? 'Save Changes' : 'Add Task'}</button>
            </div>

        </form>
    );
}

export default TaskForm;