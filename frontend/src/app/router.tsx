import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoute } from "../features/auth/components/ProtectedRoute";
import { CoursesPage } from "../pages/CoursesPage";
import { LoginPage } from "../pages/LoginPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/courses" replace />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/courses",
    element: <CoursesPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/students",
        element: <div>Students Page (Coming Soon)</div>,
      },
      {
        path: "/enrollments",
        element: <div>Enrollments Page (Coming Soon)</div>,
      },
      {
        path: "/reports",
        element: <div>Reports Page (Coming Soon)</div>,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/courses" replace />,
  },
]);