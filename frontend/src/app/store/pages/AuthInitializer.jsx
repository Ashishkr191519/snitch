import { useEffect } from "react";
import { Outlet } from "react-router";
import { useAuth } from "../../../features/auth/hook/useAuth";

const AuthInitializer = () => {
  const { handleGetMe } = useAuth();

  useEffect(() => {
    handleGetMe();
  }, []);

  return <Outlet />;
};

export default AuthInitializer;