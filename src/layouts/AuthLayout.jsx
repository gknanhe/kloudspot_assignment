
import { Navigate, Outlet } from "react-router";
import { useSelector } from "react-redux";


const AuthLayout = () => {
    const isAuthenticated = useSelector((state) => Boolean(state.auth.token));
    if(isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-700">
      <div
        className="absolute inset-0 bg-cover bg-center grayscale"
        style={{ backgroundImage: "url('/login-bg.png')" }}
      />
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative flex min-h-screen flex-col items-center justify-center gap-10 px-6 py-10 lg:flex-row lg:justify-between lg:px-[11%]">
        <h1 className="max-w-md text-3xl font-semibold leading-snug text-white">
          Welcome to the <br />
          Crowd Management System
        </h1>
        <div className="w-full max-w-[360px]">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
