
import { Navigate, Outlet, Route, Routes } from "react-router";
import { useSelector } from "react-redux";

import './App.css'
import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import CrowdEntries from "./pages/CrowdEntries";
import Login from "./pages/Login";

function ProtectedLayout() {
  const isAuthenticated = useSelector((state) => Boolean(state.auth.token));
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function App() {

  return (
    <Routes>
      {/* public : login layout */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route element={<ProtectedLayout />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/entries" element={<CrowdEntries />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />

    </Routes>
  )
}

export default App
