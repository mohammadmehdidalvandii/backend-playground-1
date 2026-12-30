import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoute } from "../features/auth/components/ProtectedRoute";
import { CoursesPage } from "../pages/CoursesPage";
import { EnrollmentsPage } from "../pages/EnrollmentsPage";
import { LoginPage } from "../pages/LoginPage";
import { StudentsPage } from "../pages/StudentsPage";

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
        element: <StudentsPage />,
      },
      {
        path: "/enrollments",
        element: <EnrollmentsPage />,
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