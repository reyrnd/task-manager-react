import { useState } from 'react';
import { LogOut, PanelLeft } from 'lucide-react';
import { menuItems } from '@/config/pages';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { logout } from '@/utils/auth';

const AppLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [expandedMenus, setExpandedMenus] = useState(['tasks']); // Tasks expanded by default

    const toggleSidebar = () => setIsSidebarCollapsed(prev => !prev);

    const toggleExpand = (menuId) => {
        setExpandedMenus(prev =>
            prev.includes(menuId)
                ? prev.filter(id => id !== menuId)
                : [...prev, menuId]
        );
    };

    // Check if activePage belongs to a parent's children
    const isChildActive = (item) => {
        return item.children?.some(child => location.pathname === child.path);
    };
    
    const handleNavigate = (path) => navigate(path);
    const handleLogout = () => logout(navigate);

    return (
        <div className="layout">
            {/* ===== Sidebar ===== */}
            <aside className={`sidebar ${isSidebarCollapsed ? 'sidebar--collapsed' : ''}`}>
                {/* Logo / Brand */}
                <div className="sidebar__brand">
                    <div className={`sidebar__logo ${isSidebarCollapsed ? 'hidden' : ''}`}>
                        <span className="sidebar__logo-icon">R</span>
                        <span className="sidebar__logo-text">TaskFlow</span>
                    </div>
                    <button
                        className="sidebar__toggle"
                        onClick={toggleSidebar}
                        aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    >
                        <PanelLeft size={15} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="sidebar__nav">
                    <ul className="sidebar__menu">
                        {menuItems.map(item => {
                            const hasChildren = item.children && item.children.length > 0;
                            const isExpanded = expandedMenus.includes(item.id);
                            const isParentActive = isChildActive(item);

                            return (
                                <li key={item.id} className="sidebar__menu-group">
                                    <button
                                        className={`sidebar__menu-item ${!hasChildren && location.pathname === item.path ? 'sidebar__menu-item--active' : ''
                                            } ${isParentActive ? 'sidebar__menu-item--parent-active' : ''}`}
                                        onClick={() => {
                                            if (hasChildren) {
                                                if (isSidebarCollapsed) {
                                                    // On collapsed sidebar, clicking parent navigates to first child
                                                    handleNavigate(item.children[0].path);
                                                } else {
                                                    toggleExpand(item.id);
                                                }
                                            } else {
                                                handleNavigate(item.path);
                                            }
                                        }}
                                        title={isSidebarCollapsed ? item.label : undefined}
                                    >
                                        <span className="sidebar__menu-icon">{item.icon}</span>
                                        {!isSidebarCollapsed && (
                                            <>
                                                <span className="sidebar__menu-label">{item.label}</span>
                                                {hasChildren && (
                                                    <span className={`sidebar__chevron ${isExpanded ? 'sidebar__chevron--open' : ''}`}>
                                                        ›
                                                    </span>
                                                )}
                                            </>
                                        )}
                                    </button>

                                    {/* Sub-menu */}
                                    {hasChildren && !isSidebarCollapsed && (
                                        <ul className={`sidebar__submenu ${isExpanded ? 'sidebar__submenu--open' : ''}`}>
                                            {item.children.map(child => (
                                                <li key={child.id}>
                                                    <button
                                                        className={`sidebar__submenu-item ${location.pathname === child.path ? 'sidebar__submenu-item--active' : ''}`}
                                                        onClick={() => handleNavigate(child.path)}
                                                    >
                                                        <span className="sidebar__menu-icon">{child.icon}</span>
                                                        <span className="sidebar__menu-label">{child.label}</span>
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Sidebar Footer — Logout */}
                <div className="sidebar__footer">
                    <button
                        className="sidebar__logout-btn"
                        onClick={handleLogout}
                        title={isSidebarCollapsed ? 'Logout' : undefined}
                    >
                        <span className="sidebar__menu-icon">
                            <LogOut size={20} />
                        </span>
                        {!isSidebarCollapsed && <span className="sidebar__menu-label">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* <button
                className="sidebar__toggle fixed"
                onClick={toggleSidebar}
                aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
                <PanelLeft size={15} />
            </button> */}

            {/* ===== Content Area ===== */}
            <main className="layout__content">
                <Outlet />
            </main>
        </div>
    );
};

export default AppLayout;
