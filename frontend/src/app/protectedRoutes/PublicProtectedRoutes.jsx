import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const PublicProtectedRoutes = () => {
  const { user, isLoading } = useSelector((store) => store.auth);
  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (user) {
    if (user.role === "seller") {
      return <Navigate to="/seller/dashboard" replace />;
    }

    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
};

export default PublicProtectedRoutes;
