import { createBrowserRouter, Link } from "react-router-dom";
import Login from "../components/page/Login/Login";
import HomeLayout from "./HomeLayout";
import { ProtectedRoutes, PublicRoutes } from "./ProtectedRoutes";
import Analytics from "../components/page/Analytics/Analytics";
import Dashboard from "../components/page/Dashboard/Dashboard";
import Patient_Management from "../components/page/Patient_Management/Patient_Management";
import Notifications from "../components/page/Notification/Notifications";


const NotFound = () => {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f7f8f7",
        fontFamily: "Inter, sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#fff",
          border: "1px solid #e7e1da",
          borderRadius: "20px",
          padding: "40px 32px",
          textAlign: "center",
          boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
        }}
      >
        <h1
          style={{
            fontSize: "72px",
            margin: 0,
            color: "#145243",
            lineHeight: 1,
          }}
        >
          404
        </h1>

        <h2
          style={{
            marginTop: "18px",
            marginBottom: "10px",
            fontSize: "22px",
            color: "#111827",
          }}
        >
          Page not found
        </h2>

        <p
          style={{
            fontSize: "14px",
            color: "#7b746d",
            lineHeight: 1.6,
            marginBottom: "28px",
          }}
        >
          The page you are looking for doesn’t exist
          or may have been moved.
        </p>

        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            height: "44px",
            padding: "0 20px",
            borderRadius: "12px",
            background: "#145243",
            color: "#fff",
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
};


const Routes = createBrowserRouter([
  {
    path: "/login",
    element: (
      <PublicRoutes>
        <Login />
      </PublicRoutes>
    ),
  },
  {
    path: "/",
    element: (
      <ProtectedRoutes>
        <HomeLayout />
      </ProtectedRoutes>
    ),
    children: [
      {
        index: true, // 👈 default homepage
        element: <Dashboard />, 
      },
      {
        path: "analytics", // 👈 NO slash
        element: <Analytics />,
      },
        {
        path: "patients", // 👈 NO slash
        element: <Patient_Management />,
      },
        {
        path: "notifications", // 👈 NO slash
        element: <Notifications />,
      },
      {
        path: "*",
        element: <NotFound />,
      },

    ],
  },
]);

export { Routes };
