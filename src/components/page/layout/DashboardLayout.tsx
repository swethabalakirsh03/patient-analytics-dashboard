import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "./layout.scss";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="layout">
      <Sidebar />

      <div className="layout__main">
        <Navbar />
        <div className="layout__content">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;