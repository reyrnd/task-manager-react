import { useState, useEffect } from "react";
import TaskList from "@/components/TaskList";
import FilterBar from "@/components/FilterBar";
import ChatInput from "@/components/ChatInput";
import TaskForm from "@/components/TaskForm";
import PageHeader from "@/components/PageHeader";
import TaskDetailModal from "@/components/TaskDetailModal";
import { useApiErrorHandler } from "@/hooks/useApiErrorHandler";
import { sortTasks } from "@/utils/sortTasks";
import { getDueDateStatus } from "@/utils/dueDateStatus";
import CustomSelect from "@/components/CustomSelect";
import { fetchTasks, createTaskApi, updateTaskStatusApi, updateTaskApi, deleteTaskApi, parseTasksApi } from "@/api/tasksApi";
import SortMenu from "../components/SortMenu";

const TasksPage = () => {
    const [tasks, setTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingTask, setEditingTask] = useState(null);
    const [viewingTask, setViewingTask] = useState(null);
    const [filter, setFilter] = useState('all');
    const [sortBy, setSortBy] = useState('urgency');
    const handleApiError = useApiErrorHandler();

    const filteredTasks = sortTasks(
        tasks.filter(task => {
            if (filter === 'active') return task.status !== 'done';
            if (filter === 'all') return true;
            if (filter === 'overdue') return getDueDateStatus(task.due_date, task.status) === 'overdue';
            return task.status === filter;
        }),
        sortBy
    );

    useEffect(() => {
        const loadTasks = async () => {
            setIsLoading(true);
            try {
                const data = await fetchTasks();
                setTasks(data);
            } catch (error) {
                handleApiError(error, 'Gagal memuat task. Coba refresh halaman.');
            } finally {
                setIsLoading(false);
            }
        };
        loadTasks();
    }, []);

    const removeTask = async (id) => {
        try {
            await deleteTaskApi(id);
            setTasks(tasks.filter(t => t.id !== id));
        } catch (error) {
            handleApiError(error, 'Gagal menghapus task. Coba lagi.');
        }
    };

    const changeTaskStatus = async (id, newStatus) => {
        try {
            const updatedTask = await updateTaskStatusApi(id, newStatus);
            setTasks(tasks.map(t => t.id === id ? updatedTask : t));
        } catch (error) {
            handleApiError(error, 'Gagal mengubah status task. Coba lagi.');
        }
    }

    const handleParseTasks = async (text) => {
        try {
            const newTasks = await parseTasksApi(text);
            setTasks([...newTasks, ...tasks]);
        } catch (error) {
            handleApiError(error, 'Gagal memproses task dari teks. Coba lagi.');
        }
    }

    const openModal = () => { setEditingTask(null); setIsModalOpen(true); };
    const openEditModal = (task) => { setEditingTask(task); setIsModalOpen(true); };
    const closeModal = () => { setIsModalOpen(false); setEditingTask(null); };

    const handleFormSubmit = async (formData) => {
        try {
            if (editingTask) {
                const updated = await updateTaskApi(editingTask.id, formData);
                setTasks(tasks.map(t => t.id === updated.id ? updated : t));
            } else {
                const created = await createTaskApi(formData);
                setTasks([created, ...tasks]);
            }
            closeModal();
        } catch (error) {
            handleApiError(error, editingTask ? 'Gagal mengubah task. Coba lagi.' : 'Gagal menambah task. Coba lagi.');
        }
    };

    return (
        <>
            <div className="grid h-full grid-rows-[auto_auto_1fr_auto]">
                <PageHeader title="Task Manager" actionLabel="+ Add New Task" onAction={openModal} />

                <div className="controls-bar">
                    <FilterBar filter={filter} onFilterChange={setFilter} />
                    <SortMenu
                        value={sortBy}
                        onChange={setSortBy}
                        options={[
                            { value: 'urgency', label: 'Urgency (default)' },
                            { value: 'due_date', label: 'Due Date' },
                            { value: 'priority', label: 'Priority' },
                            { value: 'created_at', label: 'Newest First' },
                        ]}
                    />
                </div>

                <main className="overflow-y-auto">
                    <TaskList
                        tasks={tasks}
                        filteredTasks={filteredTasks}
                        isLoading={isLoading}
                        onDelete={removeTask}
                        onEdit={openEditModal}
                        onStatusChange={changeTaskStatus}
                        onViewDetail={setViewingTask}
                    />

                    <TaskDetailModal
                        task={viewingTask}
                        isOpen={!!viewingTask}
                        onClose={() => setViewingTask(null)}
                    />
                </main>

                <ChatInput onSubmit={handleParseTasks} />
            </div>

            <div
                id="modal-overlay"
                className={`modal-overlay ${isModalOpen ? "is-open" : ""}`}
                aria-hidden={!isModalOpen}
                onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
            >
                <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">

                    <div className="modal-header">
                        <h2 id="modal-title" className="modal-title">{editingTask ? 'Edit Task' : 'New Task'}</h2>
                        <button
                            id="btn-close-modal"
                            className="btn-close"
                            aria-label="Close modal"
                            onClick={closeModal}
                        >
                            ✕
                        </button>
                    </div>

                    <TaskForm
                        onSubmit={handleFormSubmit}
                        closeModal={closeModal}
                        isModalOpen={isModalOpen}
                        editingTask={editingTask}
                    />

                </div>
            </div>
        </>
    )
}

export default TasksPage;