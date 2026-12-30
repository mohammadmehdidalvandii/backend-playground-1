import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { Navbar } from "../../../shared/components/Navbar";

export function ProtectedRoute() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");   

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  function handleLogout() {
    localStorage.removeItem("token"); 
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar onLogout={handleLogout} />
      <Outlet />
    </div>
  );
}