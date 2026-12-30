import { useNavigate } from "react-router-dom";
import { LoginForm } from "../features/auth/components/LoginForm";

export function LoginPage() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="mb-6 text-center text-2xl font-semibold text-slate-900">
          Sign In
        </h1>
        <LoginForm
          onSuccess={() => {
            navigate("/students", { replace: true });
          }}
        />
      </div>
    </main>
  );
}