import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAppContext";

const normalizeRole = (role = "") => {
  const normalized = String(role).trim().toLowerCase().replace(/[\s-]+/g, "_");
  return normalized === "instructor" ? "examiner" : normalized;
};

export default function RoleBasedRoute({ allowedRoles = [] }) {
  const { user } = useAuth();
  const role = normalizeRole(user?.role);
  return allowedRoles.map(normalizeRole).includes(role) ? (
    <Outlet />
  ) : (
    <Navigate to="/" replace />
  );
}
