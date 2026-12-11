
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import CustomerDashboard from "./pages/customer/dashboard";
import WorkerDashboard from "./pages/worker/dashboard";
import AdminDashboard from "./pages/admin/dashboard";
import RequireRole from "./components/RequireRole";
import "./pages/dashboard.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Main website */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/customer/dashboard"
          element={
            <RequireRole roles={["customer"]}>
              <CustomerDashboard />
            </RequireRole>
          }
        />

        <Route
          path="/worker/dashboard"
          element={
            <RequireRole roles={["worker"]}>
              <WorkerDashboard />
            </RequireRole>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <RequireRole roles={["admin"]}>
              <AdminDashboard />
            </RequireRole>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;