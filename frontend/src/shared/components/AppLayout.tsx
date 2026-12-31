import { Outlet, useNavigate } from "react-router-dom";
import { Navbar } from "./Navbar";

export function AppLayout() {
  const navigate = useNavigate();
  const isAuthenticated = Boolean(localStorage.getItem("accessToken"));

  function handleLogout() {
    localStorage.removeItem("accessToken");
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar
        isAuthenticated={isAuthenticated}
        onLogout={isAuthenticated ? handleLogout : undefined}
      />
      <Outlet />
    </div>
  );
}