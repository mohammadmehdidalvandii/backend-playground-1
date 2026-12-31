import { Link, NavLink } from "react-router-dom";

interface NavbarProps {
  isAuthenticated?: boolean;
  onLogout?: () => void;
}

const publicNavItems = [{ to: "/courses", label: "Courses" }];

const protectedNavItems = [
  { to: "/students", label: "Students" },
  { to: "/enrollments", label: "Enrollments" },
  { to: "/reports", label: "Reports" },
];

export function Navbar({ isAuthenticated = true, onLogout }: NavbarProps) {
  const navItems = isAuthenticated
    ? [...publicNavItems, ...protectedNavItems]
    : publicNavItems;

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link
            to="/courses"
            className="text-base font-bold tracking-tight text-indigo-700"
          >
            CourseHub
          </Link>

          <nav className="flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {isAuthenticated && onLogout ? (
          <button
            type="button"
            onClick={onLogout}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
}