import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router";

const PublicProtectedRoutes = () => {
  const { user, isLoading } = useSelector((store) => store.auth);
  const location = useLocation();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  // Allow reset-password and forgot-password even if user is currently logged in
  if (
    location.pathname.includes("reset-password") ||
    location.pathname.includes("forgot-password")
  ) {
    return <Outlet />;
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
