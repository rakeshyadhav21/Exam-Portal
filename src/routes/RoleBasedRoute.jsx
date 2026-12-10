import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAppContext";

const normalizeRole = (role = "") => role.toLowerCase().replaceAll(" ", "_");

export default function RoleBasedRoute({ allowedRoles = [] }) {
  const { user } = useAuth();
  const role = normalizeRole(user?.role);
  return allowedRoles.map(normalizeRole).includes(role) ? (
    <Outlet />
  ) : (
    <Navigate to="/" replace />
  );
}
