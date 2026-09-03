import { createBrowserRouter, Navigate } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import { menuItems } from "./config/pages";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ErrorPage from "./pages/ErrorPage";
import RedirectIfAuthenticated from "./components/RedirectIfAuthenticated";

const allPages = menuItems.flatMap(item => item.children ? item.children : [item]);
console.log(allPages);

const router = createBrowserRouter([
    { path: '/login', element: <RedirectIfAuthenticated><LoginPage /></RedirectIfAuthenticated>, errorElement: <ErrorPage /> },
    { path: '/register', element: <RedirectIfAuthenticated><RegisterPage /></RedirectIfAuthenticated>, errorElement: <ErrorPage /> },
    {
        path: '/',
        element: <ProtectedRoute><AppLayout /></ProtectedRoute>,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <Navigate to="/tasks" replace /> },
            ...allPages.map(page => ({
                path: page.path.replace(/^\//, ''),
                element: <page.component label={page.label} icon={page.icon} />
            }))
        ]
    },
]);

export default router;