// src/ layout/ DashboardLayout.jsx

import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function DashboardLayout() {
    return (
        <div className="flex min-h-screen bg-gray-100">

            <Sidebar />

            <div className="flex-1 p-6">
                <Outlet />

            </div>
        </div>
    )
}

export default DashboardLayout