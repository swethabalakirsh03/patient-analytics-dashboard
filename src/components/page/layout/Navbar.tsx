import { useLocation } from "react-router-dom";
import { Search, Bell, User } from "lucide-react";
import "./navbar.scss";

const Navbar = () => {
  const location = useLocation();

  // GET PAGE NAME FROM ROUTE
   const getPageTitle = () => {
    const path = location.pathname;

    // HOME ROUTE
    if (path === "/") {
      return "Dashboard";
    }

    // REMOVE "/"
    const page = path.substring(1);

    // CAPITALIZE FIRST LETTER
    return page.charAt(0).toUpperCase() + page.slice(1);
  };

  return (
    <header className="navbar">

      {/* LEFT */}
      <div className="navbar__left">
        <h2>{getPageTitle()}</h2>

        <div className="divider_nav">—</div>

        <span>Wednesday, 29 April 2025</span>
      </div>

      {/* RIGHT */}
      <div className="navbar__right">

        {/* SEARCH */}
        <div className="search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search patients, records..."
          />
        </div>

        {/* ICONS */}
        <button className="icon">
          <Bell size={16} />
          <div className="dot"></div>
        </button>

        <button className="icon">
          <User size={16} />
        </button>

      </div>
    </header>
  );
};

export default Navbar;