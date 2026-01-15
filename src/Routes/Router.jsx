
import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "../Pages/Auth/Login";
import Register from "../Pages/Auth/Register";
import AdminLayout from "../Layouts/AdminLayout";
import DashboardPage from "../Pages/Dashboard/DashboardPage";
import TransferPage from "../Pages/Transfer/TransferPage";
import AccountsPage from "../Pages/Accounts/AccountsPage";
import ReportsPage from "../Pages/Reports/ReportsPage";
import SettingsPage from "../Pages/Settings/SettingsPage";
import ProtectedRoute from "./ProtectedRoute";

const Router = createBrowserRouter([
    {
        path: "/",
        element: <Login />,
    },
    {
        path: "/register",
        element: <Register />,
    },
    {
        path: "/admin",
        element: (
            <ProtectedRoute>
                <AdminLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                index: true,
                element: <Navigate to="/admin/dashboard" replace />,
            },
            {
                path: "dashboard",
                element: <DashboardPage />,
            },
            {
                path: "transfer",
                element: <TransferPage />,
            },
            {
                path: "rekening",
                element: <AccountsPage />,
            },
            {
                path: "laporan",
                element: <ReportsPage />,
            },
            {
                path: "settings",
                element: <SettingsPage />,
            },
        ],
    },
]);

export default Router;