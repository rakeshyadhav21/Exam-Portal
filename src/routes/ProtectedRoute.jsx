import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAppContext";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  if (loading) return <div className="p-8 text-center text-sm text-slate-500">Checking session…</div>;
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />;
}
