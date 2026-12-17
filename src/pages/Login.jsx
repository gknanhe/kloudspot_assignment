import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import Logo from "../components/Logo";
import { login } from "../redux/features/auth/authSlice";

function Field({ id, label, children }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="absolute -top-2 left-3 bg-white px-1 text-xs text-slate-500">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "h-11 w-full rounded border border-slate-300 px-3 text-sm text-slate-900 outline-none focus:border-[#009688]";

export default function Login() {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const loading = status === "loading";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(login({ email: loginId, password })).unwrap();
      navigate("/dashboard", { replace: true });
    } catch(error) {
      // The rejected thunk exposes its message through Redux state.
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-xl">
      {/* <div className="flex h-28 items-center justify-center bg-[linear-gradient(135deg,#145c58,#0f4a47)]">
        <Logo />
      </div> */}
  <div
        className="flex h-[110px] items-center justify-center  bg-cover bg-center"
        style={{ backgroundImage: "url('/login-card-bg.svg')" }}
        >
        <Logo />
    </div>
      <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
        <Field id="loginId" label="Log In *">
          <input
            id="loginId"
            type="text"
            required
            autoComplete="email"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
            className={inputClass}
          />
        </Field>

        <Field id="password" label="Password *">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`${inputClass} pr-11`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-800"
          >
            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </Field>

        {error && (
          <p role="alert" className="rounded bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="h-11 w-full rounded bg-[#009688] text-base text-white hover:bg-[#00897b] disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
