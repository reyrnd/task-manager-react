import TaskCard from "./TaskCard";

const TaskList = ({ tasks, filteredTasks, isLoading, onDelete, onEdit, onStatusChange, onViewDetail }) => {
    return (
        <section className="task-section">
            <div id="task-list" className="task-list p-5">
                {filteredTasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        {...task}
                        onDelete={onDelete}
                        onEdit={onEdit}
                        onStatusChange={onStatusChange}
                        onViewDetail={onViewDetail}
                    />
                ))}
            </div>
            {tasks.length === 0 && !isLoading && (
                <div id="empty-state-no-tasks" className="empty-state">
                    <p>Belum ada task. Klik <strong>+ Add New Task</strong> untuk memulai.</p>
                </div>
            )}
            {tasks.length > 0 && filteredTasks.length === 0 && !isLoading && (
                <div id="empty-state-no-match" className="empty-state">
                    <p>Tidak ada task yang sesuai filter.</p>
                </div>
            )}
            {isLoading && (
                <div id="empty-state-loading" className="loading-state">
                    <p>Loading...</p>
                </div>
            )}

        </section>
    );
}

export default TaskList;