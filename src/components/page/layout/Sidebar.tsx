import {
  LayoutDashboard,
  Activity,
  Users,
  Bell,
  CircleHelp,
  Settings,
  LogOut,
} from "lucide-react";

import "./sidebar.scss";
import { NavLink, useNavigate } from "react-router-dom";
import { useStore } from "../../../app/Store";

const Sidebar = () => {
    const setToken = useStore((state) => state.setToken);
    const {Token} = useStore();

const tokenData = JSON.parse(Token || "{}");

const email = tokenData?.email || "";

const displayName = email
  ? email.split("@")[0]
      .replace(/[._]/g, " ")
      .replace(/\b\w/g, (char: string) => char.toUpperCase())
  : "Dr. Rachel Kim";



    const handleLogout = () => {
    setToken(null);
    localStorage.removeItem(
    "patient-analytics-dashboard-store"
     );

    localStorage.removeItem("user");
    window.location.reload();
        window.location.href="/login"

  };

  return (
    <aside className="sidebar">

      {/* LOGO */}
      <div className="sidebar__logo">
        <div className="logo">+</div>

        <div className="logo__text">
          <h3>MedCore</h3>
          <span>ENTERPRISE</span>
        </div>
      </div>

      {/* NAVIGATION */}
    <nav className="sidebar__nav">

  <div className="sidebar__group">
    <p className="sidebar__section">MAIN</p>

    <NavLink
      to="/"
      className={({ isActive }) =>
        isActive ? "nav__item active" : "nav__item"
      }
    >
      <LayoutDashboard size={16} />
      <span>Dashboard</span>
    </NavLink>

    <NavLink
      to="/analytics"
      className={({ isActive }) =>
        isActive ? "nav__item active" : "nav__item"
      }
    >
      <Activity size={16} />
      <span>Analytics</span>
    </NavLink>

    <NavLink
      to="/patients"
      className={({ isActive }) =>
        isActive ? "nav__item active" : "nav__item"
      }
    >
      <Users size={16} />
      <span>Patients</span>

      <div className="badge">6</div>
    </NavLink>
  </div>

  <div className="sidebar__group">
    <p className="sidebar__section">TOOLS</p>

    <NavLink
      to="/notifications"
      className={({ isActive }) =>
        isActive ? "nav__item active" : "nav__item"
      }
    >
      <Bell size={16} />
      <span>Notifications</span>

      <div className="badge small">4</div>
    </NavLink>

    <NavLink
      to="/support"
      className={({ isActive }) =>
        isActive ? "nav__item active" : "nav__item"
      }
    >
      <CircleHelp size={16} />
      <span>Support</span>
    </NavLink>

    <NavLink
      to="/settings"
      className={({ isActive }) =>
        isActive ? "nav__item active" : "nav__item"
      }
    >
      <Settings size={16} />
      <span>Settings</span>
    </NavLink>

  </div>

</nav>
      {/* FOOTER */}
      <div className="sidebar__footer">

        <div className="sidebar__user">

          <div className="avatar">
            DR
          </div>

          <div className="user__info">
  <p>{displayName}</p>
            <span>Chief Medical Officer</span>
          </div>

        </div>

        <button className="logout"
          onClick={handleLogout}>
          <LogOut size={15} />
          <span>Sign out</span>
        </button>

      </div>

    </aside>
  );
};

export default Sidebar;