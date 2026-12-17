
import { useEffect } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import './App.css'
import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import CrowdEntries from "./pages/CrowdEntries";
import Login from "./pages/Login";
import { sessionExpired } from "./redux/features/auth/authSlice";

function ProtectedLayout() {
  const isAuthenticated = useSelector((state) => Boolean(state.auth.token));
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const clearExpiredSession = () => dispatch(sessionExpired());
    window.addEventListener("crowd-management:session-expired", clearExpiredSession);
    return () => window.removeEventListener("crowd-management:session-expired", clearExpiredSession);
  }, [dispatch]);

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
