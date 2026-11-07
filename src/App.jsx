import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Children from "./pages/Children";
import Donors from "./pages/Donors";
import Staff from "./pages/Staff";
import Volunteers from "./pages/Volunteers";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/app" element={<Layout />}>

          <Route index element={<Navigate to="dashboard" />} />

          <Route path="dashboard" element={<Dashboard />} />

          <Route
            path="children"
            element={
              <ProtectedRoute allowedRoles={["admin", "staff"]}>
                <Children />
              </ProtectedRoute>
            }
          />

          <Route
            path="staff"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Staff />
              </ProtectedRoute>
            }
          />

          <Route
            path="donors"
            element={
              <ProtectedRoute allowedRoles={["admin", "donor"]}>
                <Donors />
              </ProtectedRoute>
            }
          />

          <Route
            path="volunteers"
            element={
              <ProtectedRoute allowedRoles={["admin", "volunteer"]}>
                <Volunteers />
              </ProtectedRoute>
            }
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;