import { useSelector } from "react-redux";
import { Outlet } from "react-router";
import { useAuth } from "../../../features/auth/hook/useAuth";
import { useEffect } from "react";
import ScrollToTop from "../../components/ScrollToTop";

const AuthInitializer = () => {
  const { handleGetMe } = useAuth();
  const { isLoading } = useSelector((state) => state.auth);

  useEffect(() => {
    // Check if token was passed in redirect URL (from Google OAuth)
    try {
      const isResetPassword = window.location.pathname.includes("reset-password");
      if (!isResetPassword) {
        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");
        if (token) {
          localStorage.setItem("token", token);
          // Clean query parameter from URL without page reload
          const newUrl = window.location.pathname;
          window.history.replaceState({}, document.title, newUrl);
        }
      }
    } catch (e) {
      console.error("Token parsing error:", e);
    }

    handleGetMe();
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-black text-white font-mono text-sm">
        <div className="flex items-center gap-3">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
          <span className="uppercase tracking-[0.2em]">SNITCH ATELIER...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
};

export default AuthInitializer;
