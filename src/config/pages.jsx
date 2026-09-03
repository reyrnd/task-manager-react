import TasksPage from '@/pages/TasksPage';
import { ListChecks, ArchiveRestore, BadgeDollarSign, CalendarDays, Settings, LayoutDashboard } from 'lucide-react';
import ArchivedPage from '@/pages/ArchivedPage';


const ComingSoon = ({ label }) => (
    <div className="empty-state">{label} — Coming Soon</div>
);

export const menuItems = [
    {
        id: 'tasks',
        label: 'Tasks',
        icon: <ListChecks size={20} />,
        children: [
            { id: 'tasks-all', path: '/tasks', label: 'All Tasks', icon: <ListChecks size={15} />, component: TasksPage },
            { id: 'tasks-board', path: '/tasks/board', label: 'Board', icon: <LayoutDashboard size={15} />, component: ComingSoon },
            { id: 'tasks-archive', path: '/tasks/archive', label: 'Archive', icon: <ArchiveRestore size={15} />, component: ArchivedPage },
        ],
    },
    {
        id: 'finance',
        label: 'Finance',
        icon: <BadgeDollarSign size={20} />,
        children: [
            { id: 'finance-all', path: '/finances', label: 'All Finance', icon: <BadgeDollarSign size={15} />, component: ComingSoon },
            { id: 'finance-board', path: '/finance/board', label: 'Board', icon: '📌', component: ComingSoon },
            { id: 'finance-archive', path: '/finance/archive', label: 'Archive', icon: <ArchiveRestore size={15} />, component: ComingSoon },
        ],
    },
    {
        id: 'calendar',
        path: '/calendar',
        label: 'Calendar',
        icon: <CalendarDays size={20} />,
        component: ComingSoon
    },
    {
        id: 'settings',
        path: '/settings',
        label: 'Settings',
        icon: <Settings size={20} />,
        component: ComingSoon
    },
];

// Helper: "ratain" semua item (termasuk children) jadi 1 lookup map
export const pageRegistry = menuItems.reduce((map, item) => {
    if (item.children) {
        item.children.forEach(child => { map[child.id] = child; });
    } else {
        map[item.id] = item;
    }
    return map;
}, {});