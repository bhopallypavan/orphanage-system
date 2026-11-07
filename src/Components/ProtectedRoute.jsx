import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) return <Navigate to="/" />;

  if (!allowedRoles.includes(user.role)) {
    return <h1 className="p-6 text-red-500">Access Denied</h1>;
  }

  return children;
}