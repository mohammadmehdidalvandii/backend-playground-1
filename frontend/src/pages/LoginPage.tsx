import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LoginForm } from "../features/auth/components/LoginForm";

const DEMO_CREDENTIALS = {
  email: "admin@example.com",
  password: "AdminPassword123!",
} as const;

type CopyField = keyof typeof DEMO_CREDENTIALS;

export function LoginPage() {
  const navigate = useNavigate();
  const [copiedField, setCopiedField] = useState<CopyField | null>(null);

  const handleCopy = async (field: CopyField, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Clipboard API may be blocked in non-HTTPS contexts other than localhost
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="mb-1 text-center text-sm font-semibold text-indigo-700">
          CourseHub
        </p>
        <h1 className="mb-6 text-center text-2xl font-semibold text-slate-900">
          Sign In
        </h1>

        <LoginForm
          onSuccess={() => {
            navigate("/students", { replace: true });
          }}
        />

        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
          <p className="mb-2 font-medium text-slate-800">
            Demo Account (Seeded)
          </p>

          <div className="flex items-center justify-between gap-2 py-1">
            <span className="truncate">
              Email:{" "}
              <code className="rounded bg-white px-1.5 py-0.5 text-slate-800">
                {DEMO_CREDENTIALS.email}
              </code>
            </span>
            <button
              type="button"
              onClick={() => handleCopy("email", DEMO_CREDENTIALS.email)}
              className="shrink-0 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100"
            >
              {copiedField === "email" ? "Copied!" : "Copy"}
            </button>
          </div>

          <div className="mt-1 flex items-center justify-between gap-2 py-1">
            <span className="truncate">
              Password:{" "}
              <code className="rounded bg-white px-1.5 py-0.5 text-slate-800">
                {DEMO_CREDENTIALS.password}
              </code>
            </span>
            <button
              type="button"
              onClick={() => handleCopy("password", DEMO_CREDENTIALS.password)}
              className="shrink-0 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100"
            >
              {copiedField === "password" ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        <p className="mt-4 text-center text-sm text-slate-500">
          <Link to="/courses" className="text-indigo-600 hover:underline">
            Back to Courses
          </Link>
        </p>
      </div>
    </main>
  );
}