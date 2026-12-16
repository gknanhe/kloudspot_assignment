import { Home, Menu, Power } from "lucide-react";
import React from "react";
import { NavLink, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import Logo from "../Logo";
import { logout } from "../../redux/features/auth/authSlice";


function EntriesIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 8l8 8M16 10v6h-6" />
    </svg>
  );
}


const links = [
  { to: "/dashboard", label: "Overview", icon: Home },
  { to: "/entries", label: "Crowd Entries", icon: EntriesIcon },
];


const Sidebar = ({ collapsed, onToggle }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <aside
  className={`flex shrink-0 flex-col bg-[#1c2b2b] px-4 text-white transition-[width] duration-200 ${
    collapsed ? "w-24" : "w-60"
  }`}
 style={{
  backgroundImage: "url('/sidebar-bg.svg')",
  // backgroundSize: "100% 100%",
  backgroundRepeat: "no-repeat",

  backgroundPosition: "top",

}}
>
      <div
        className={`flex h-24 items-center ${collapsed ? "justify-center" : "justify-between px-2"}`}
      >
        {!collapsed && <Logo />}
        <button
          onClick={onToggle}
          aria-label="Toggle sidebar"
          className="p-2 text-white/90 hover:text-white"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <nav className="mt-2 space-y-3">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              `relative flex items-center gap-4 rounded-lg py-3 text-base ${
                collapsed ? "justify-center" : "px-4"
              } ${isActive ? "bg-white/20" : "text-white/90 hover:bg-white/10"}`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute -left-4 top-1/2 h-9 w-1.5 -translate-y-1/2 rounded-r bg-white" />
                )}
                <Icon className="h-6 w-6 shrink-0" />
                {!collapsed && <span>{label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        title={collapsed ? "Logout" : undefined}
        className={`mt-auto mb-8 flex items-center gap-4 rounded-lg py-3 text-base text-white/90 hover:bg-white/10 ${
          collapsed ? "justify-center" : "px-4"
        }`}
      >
        <Power className="h-6 w-6 shrink-0" />
        {!collapsed && "Logout"}
      </button>
    </aside>
  );
};

export default Sidebar;
