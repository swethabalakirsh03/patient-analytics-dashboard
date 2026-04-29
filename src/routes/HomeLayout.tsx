import { Outlet } from "react-router-dom";
import Sidebar from "../components/page/layout/Sidebar";
import Navbar from "../components/page/layout/Navbar";

const HomeLayout = () => {
  return (
    <div className="layout">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="main">
        <Navbar />
        <div className="content_">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default HomeLayout;