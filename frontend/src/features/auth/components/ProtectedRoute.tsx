import { Navigate, Outlet } from "react-router-dom";
import { getStoredToken } from "../../../shared/api/client";

export function ProtectedRoute() {
  const token = getStoredToken();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}