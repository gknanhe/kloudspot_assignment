
import { Navigate, Route, Routes } from "react-router";

import './App.css'
import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import CrowdEntries from "./pages/CrowdEntries";
import Login from "./pages/Login";

function App() {

  return (
    <Routes>
      {/* public : login layout */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>

      {/* private : dashboard layout */}
      {/* <Route element={<ProtectedLayout />}> */}
        <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/entries" element={<CrowdEntries />} />
        </Route>
      {/* </Route> */}

      <Route path="*" element={<Navigate to="/dashboard" replace />} />

    </Routes>
  )
}

export default App
