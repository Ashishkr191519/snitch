import { useSelector } from "react-redux";
import { Outlet } from "react-router";
import { useAuth } from "../../../features/auth/hook/useAuth";
import { useEffect } from "react";

const AuthInitializer = () => {
  const { handleGetMe } = useAuth();
  const { isLoading } = useSelector((state) => state.auth);

  useEffect(() => {
    handleGetMe();
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return <Outlet />;
};

export default AuthInitializer;
