import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const SellerProtectedRoute = () => {
  const { user, isLoading } = useSelector((store) => store.auth);
  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }
  if (user.role !== "seller") {
    return <Navigate to="/home" replace />;
  }
  return <Outlet />;
};

export default SellerProtectedRoute;
