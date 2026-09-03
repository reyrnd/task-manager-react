export const getDueDateStatus = (dueDate, status) => {
    if (status === 'done') return 'normal';

    const due = new Date(dueDate);
    const today = new Date();
    const diffMs = due - today;
    const diffHours = diffMs / (1000 * 60 * 60);

    if (diffHours < 0) return 'overdue';
    if (diffHours <= 24) return 'due-soon';
    return 'normal';
}

export const getOverdueText = (dueDate) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffDays = Math.floor((today - due) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Terlambat hari ini';
    return `${diffDays} hari terlambat`;
}