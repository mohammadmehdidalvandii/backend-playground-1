import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoute } from "../features/auth/components/ProtectedRoute";
import { CoursesPage } from "../pages/CoursesPage";
import { EnrollmentsPage } from "../pages/EnrollmentsPage";
import { LoginPage } from "../pages/LoginPage";
import { ReportsPage } from "../pages/ReportsPage";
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
        element: <ReportsPage />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/courses" replace />,
  },
]);