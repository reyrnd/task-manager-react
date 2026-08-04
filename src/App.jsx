import './App.css'
import TaskForm from '@/components/TaskForm'
import TaskList from '@/components/TaskList'
import FilterBar from '@/components/FilterBar'
import LoginForm from '@/components/LoginForm'
import RegisterForm from '@/components/RegisterForm'
import { useState, useEffect } from 'react'
import { GooeyToaster, gooeyToast } from 'goey-toast'
import ChatInput from '@/components/ChatInput'
import { fetchTasks, createTaskApi, updateTaskStatusApi, updateTaskApi, deleteTaskApi, parseTasksApi } from './api/tasksApi'


function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const filteredTasks = tasks.filter(task => filter === 'all' || task.status === filter);

  const handleRegisterSuccess = () => {
    setIsRegisterOpen(false);
  };

  const handleLoginSuccess = (token) => {
    setToken(token);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  const handleErrorNotification = (message) => {
    gooeyToast.error(message, {
      showTimestamp: false,
    });
  }

  const handleApiError = (error, fallbackMessage) => {
    if (error.isAuthError) {
      handleLogout();
      handleErrorNotification('Sesi kamu telah berakhir. Silahkan login kembali.');
    } else {
      handleErrorNotification(fallbackMessage);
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

  useEffect(() => {
    const loadTasks = async () => {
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
  }, []); // array kosong = cuma jalan SEKALI pas mount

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

  // Buka modal utk CREATE
  const openModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  // Buka modal utk EDIT
  const openEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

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
      {!token && !isRegisterOpen ? (
        <LoginForm onLoginSuccess={handleLoginSuccess} onRegister={() => setIsRegisterOpen(true)} onError={handleErrorNotification} />
      ) : !token && isRegisterOpen ? (
        <RegisterForm onRegisterSuccess={handleRegisterSuccess} onLogin={() => setIsRegisterOpen(false)} onError={handleErrorNotification} />
      ) : (
        <>
          <GooeyToaster position="top-right" />
          <div className="app-wrapper h-screen grid grid-rows-[auto_auto_1fr_auto]">
            <header className="app-header">
              <h1 className="app-title">Task Manager</h1>
              <div className="header-actions flex gap-3">
                <button id="btn-open-modal" className="btn-add-task" onClick={openModal}>
                  + Add New Task
                </button>
                <button className="btn-logout" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </header>

            <FilterBar filter={filter} onFilterChange={(e) => setFilter(e.target.value)} />

            <main className="flex flex-col overflow-x-auto scrollbar-none rounded-lg">
              <TaskList
                tasks={tasks}
                filteredTasks={filteredTasks}
                isLoading={isLoading}
                onDelete={removeTask}
                onEdit={openEditModal}
                onStatusChange={changeTaskStatus}
              />
            </main>

            <ChatInput onSubmit={handleParseTasks} className="fixed" />
          </div>

          <div id="modal-overlay" className={`modal-overlay ${isModalOpen ? "is-open" : ""}`} aria-hidden={!isModalOpen}
            onClick={(e) => { if (e.target.id === 'modal-overlay') closeModal(); }}
          >
            <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">

              <div className="modal-header">
                <h2 id="modal-title" className="modal-title">{editingTask ? 'Edit Task' : 'New Task'}</h2>
                <button id="btn-close-modal" className="btn-close" aria-label="Close modal" onClick={closeModal}>✕</button>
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
      )}
    </>
  )
}

export default App
