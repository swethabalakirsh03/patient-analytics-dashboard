import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../app/Store";

export const ProtectedRoutes = ({ children }) => {
  const navigate = useNavigate();
  const token = useStore((state) => state.Token);
  // const token = localStorage.getItem("isIVFLogin");

  useEffect(() => {
    if (token == "") {
      navigate("/login", { replace: true });
    }
  }, [token]);

  return token !== "" ? children : null;
};

export const PublicRoutes = ({ children }) => {
  const navigate = useNavigate();
  const token = useStore((state) => state.Token);

  useEffect(() => {
    if (token !== "") {
      navigate("/", { replace: true });
    }
  }, [token, navigate]);

  return token === "" ? children : null;
};
