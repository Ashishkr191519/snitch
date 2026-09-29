import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const PrivateProtectedRoute = () => {
  const { user, isLoading } = useSelector((store) => store.auth);
  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (!user) {
    return <Navigate to={"/auth/login"} />;
  }
  return <Outlet />;
};

export default PrivateProtectedRoute;
