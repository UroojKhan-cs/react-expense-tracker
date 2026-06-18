// src/ App.jsx

import { Routes, Route } from "react-router-dom"

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Reports from "./pages/Reports";

import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./layout/DashboardLayout";

function App() {


  return (
    <>
     <Routes>
      
      <Route path="/" element={<Login />} />
      
        <Route 
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          
          <Route path="/dashboard" element={<Dashboard />} />
      
          <Route path="/transactions" element={<Transactions />} />
      
          <Route path="/reports" element={<Reports />} />

        </Route>
  </Routes>
    </>
  )
}

export default App
