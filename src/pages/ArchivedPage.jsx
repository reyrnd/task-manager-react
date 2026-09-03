import { fetchArchivedTasks, restoreTaskApi } from "@/api/tasksApi";
import { useState, useEffect } from "react";
import ArchivedTaskCard from "@/components/ArchivedTaskCard";
import PageHeader from "@/components/PageHeader";
import { useApiErrorHandler } from "@/hooks/useApiErrorHandler";

const ArchivedPage = () => {
    const [archivedTasks, setArchivedTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const handleApiError = useApiErrorHandler();

    useEffect(() => {
        const loadArchivedTasks = async () => {
            setIsLoading(true);
            try {
                const data = await fetchArchivedTasks();
                setArchivedTasks(data);
            } catch (error) {
                handleApiError(error, 'Gagal memuat task yang diarsipkan. Coba refresh halaman.');
            } finally {
                setIsLoading(false);
            }
        };
        loadArchivedTasks();
    }, []);

    const restoreTask = async (id) => {
        try {
            await restoreTaskApi(id);
            setArchivedTasks(archivedTasks.filter(t => t.id !== id));
        } catch (error) {
            handleApiError(error, 'Gagal mengembalikan task. Coba lagi.');
        }
    }

    return (
        <main className="archived-page">
            <PageHeader title="Archived Tasks" />
            <section className="task-section">
                <div id="task-list" className="task-list p-5">
                    {archivedTasks.map((task) => (
                        <ArchivedTaskCard key={task.id} {...task} onRestore={restoreTask} />
                    ))}
                </div>
                {archivedTasks.length === 0 && !isLoading && (
                    <div id="empty-state-no-archived" className="empty-state">
                        <p>Belum ada task yang diarsipkan.</p>
                    </div>
                )}
                {isLoading && (
                    <div id="loading-state" className="loading-state">
                        <p>Loading...</p>
                    </div>
                )}
            </section>
        </main>
    );
};

export default ArchivedPage;