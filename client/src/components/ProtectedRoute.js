import React from "react";
import { Navigate } from "react-router-dom";

//this component wraps around the page we want to protect
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
