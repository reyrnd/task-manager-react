import './App.css'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import FilterBar from './components/FilterBar'
import { useState, useEffect } from 'react'
import { fetchTasks, fetchTaskById, createTaskApi, updateTaskStatusApi, deleteTaskApi } from './api/tasksApi'

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [filter, setFilter] = useState('all');

  const filteredTasks = tasks.filter(task => filter === 'all' || task.status === filter);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await fetchTasks();
        setTasks(data);
      } catch (error) {
        setError('Gagal memuat task. Coba refresh halaman.');
      } finally {
        setIsLoading(false);
      }
    };
    loadTasks();
  }, []); // array kosong = cuma jalan SEKALI pas mount

  const addTask = async (data) => {
    try {
      const newTask = await createTaskApi(data);
      setTasks([...tasks, newTask]);
      closeModal();
    } catch (error) {
      setError('Gagal menambahkan task. Coba lagi.'); // sementara, bisa diganti UI lebih baik nanti
    }
  }

  const removeTask = async (id) => {
    try{
      await deleteTaskApi(id);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (error) {
      setError('Gagal menghapus task. Coba lagi.');
    }
  };

  const doneTask = async (id) => {
    try {
      const updatedTask = await updateTaskStatusApi(id, 'done');
      setTasks(tasks.map(t => t.id === id ? updatedTask : t));
    } catch (error) {
      setError('Gagal mengubah status task. Coba lagi.');
    }
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="app-wrapper">
        <header className="app-header">
          <h1 className="app-title">Task Manager</h1>
          <button id="btn-open-modal" className="btn-add-task" onClick={openModal}>
            + Add New Task
          </button>
        </header>

        <FilterBar filter={filter} onFilterChange={(e) => setFilter(e.target.value)} />

        <TaskList tasks={tasks} onDelete={removeTask} onDone={doneTask} filteredTasks={filteredTasks} isLoading={isLoading} />
      </div>


      <div id="modal-overlay" className={`modal-overlay ${isModalOpen ? "is-open" : ""}`} aria-hidden={!isModalOpen}
        onClick={(e) => { if (e.target.id === 'modal-overlay') closeModal(); }}
      >
        <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">

          <div className="modal-header">
            <h2 id="modal-title" className="modal-title">New Task</h2>
            <button id="btn-close-modal" className="btn-close" aria-label="Close modal" onClick={closeModal}>✕</button>
          </div>

          <TaskForm addTask={addTask} closeModal={closeModal} isModalOpen={isModalOpen} />
        </div>
      </div>
    </>
  )
}

export default App
