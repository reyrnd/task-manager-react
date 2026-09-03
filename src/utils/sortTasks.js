const getTier = (task) => {
    if (task.status === 'done') return 2;

    const due = new Date(task.due_date);
    due.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return due <= today ? 0 : 1;
};

const priorityWeight = { high: 0, medium: 1, low: 2 };

export const sortTasks = (tasks, sortBy = 'urgency') => {
    const sorted = [...tasks];

    if (sortBy === 'urgency') {
        // default lama kamu — tetap dipertahankan sebagai pilihan
        return sorted.sort((a, b) => {
            const tierA = getTier(a);
            const tierB = getTier(b);
            if (tierA !== tierB) return tierA - tierB;
            return new Date(a.due_date) - new Date(b.due_date);
        });
    }

    if (sortBy === 'due_date') {
        return sorted.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
    }

    if (sortBy === 'priority') {
        return sorted.sort((a, b) => priorityWeight[a.priority] - priorityWeight[b.priority]);
    }

    if (sortBy === 'created_at') {
        return sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)); // terbaru dulu
    }

    return sorted;
};