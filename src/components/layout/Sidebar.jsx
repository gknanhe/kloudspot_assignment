import { Home, Menu, Power } from "lucide-react";
import React from "react";
import { NavLink, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import Logo from "../Logo";
import { logout } from "../../redux/features/auth/authSlice";
import homeIcon from "../../assets/icons/home.svg";
import overviewIcon from "../../assets/icons/overview.svg";


const links = [
  { to: "/dashboard", label: "Overview", icon: homeIcon },
  { to: "/entries", label: "Crowd Entries", icon: overviewIcon },
];

const Sidebar = ({ collapsed, onToggle, mobileOpen, onMobileClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex h-dvh w-60 shrink-0 flex-col bg-[#1c2b2b] px-4 text-white transition-[transform,width] duration-200 lg:static lg:z-auto lg:translate-x-0 ${
        mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      } ${collapsed ? "lg:w-24" : "lg:w-60"}`}
      style={{
        backgroundImage: "url('/sidebar-bg.svg')",
        // backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",

        backgroundPosition: "top",
      }}
    >
      <div
        className={`flex h-20 shrink-0 items-center ${!collapsed || mobileOpen ? "justify-between px-2" : "justify-center"}`}
      >
        {(!collapsed || mobileOpen) && <Logo />}
        <button
          onClick={() => (mobileOpen ? onMobileClose() : onToggle())}
          aria-label={mobileOpen ? "Close navigation menu" : "Toggle sidebar"}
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
            title={collapsed && !mobileOpen ? label : undefined}
            onClick={() => mobileOpen && onMobileClose()}
            className={({ isActive }) =>
              `relative flex items-center gap-4 rounded-lg py-3 text-base ${
                collapsed && !mobileOpen ? "justify-center" : "px-4"
              } ${isActive ? "bg-white/20" : "text-white/90 hover:bg-white/10"}`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute -left-4 top-1/2 h-9 w-1.5 -translate-y-1/2 rounded-r bg-white" />
                )}
                {/* <Icon className="h-6 w-6 shrink-0" /> */}
                <img src={Icon} alt="" className="h-5 w-auto" />

                {(!collapsed || mobileOpen) && <span>{label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        title={collapsed && !mobileOpen ? "Logout" : undefined}
        className={`mt-auto mb-8 flex items-center gap-4 rounded-lg py-3 text-base text-white/90 hover:bg-white/10 ${
          collapsed && !mobileOpen ? "justify-center" : "px-4"
        }`}
      >
        <Power className="h-6 w-6 shrink-0" />
        {(!collapsed || mobileOpen) && "Logout"}
      </button>
    </aside>
  );
};

export default Sidebar;
