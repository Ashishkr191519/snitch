import { useDispatch } from "react-redux";
import {
  getMeUser,
  loginUser,
  logoutUser,
  registerUser,
  forgotPasswordUser,
  resetPasswordUser,
  getSellerStatusApi,
} from "../service/auth.api";
import { setError, setLoading, setUser } from "../state/authSlice";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
export const useAuth = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      isSeller: false,
    },
    mode: "onBlur",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [sellerExists, setSellerExists] = useState(false);
  const [checkingSeller, setCheckingSeller] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    const checkSeller = async () => {
      try {
        const res = await getSellerStatusApi();
        if (isMounted && res?.success) {
          setSellerExists(!!res.sellerExists);
        }
      } catch (err) {
        console.error("Seller status error:", err);
      } finally {
        if (isMounted) setCheckingSeller(false);
      }
    };
    checkSeller();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleRegister = async (data) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const { confirmPassword, ...payload } = data;

      const res = await registerUser(payload);

      toast.success(res?.message || "Registration successful! Please verify your email.");

      reset();
      navigate("/auth/login");

      return res;
    } catch (error) {
      const message = error?.response?.data?.message || "Registration failed";

      dispatch(setError(message));
      toast.error(message);

      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };
  const handleLogin = async (data) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      const res = await loginUser(data);
      if (res?.token) {
        localStorage.setItem("token", res.token);
      }
      dispatch(setUser(res.user));
      return res;
    } catch (error) {
      dispatch(setError(error?.response?.data?.message || "Login failed"));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleGetMe = async () => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const res = await getMeUser();

      dispatch(setUser(res.user));

      return res;
    } catch (error) {
      localStorage.removeItem("token");
      dispatch(setUser(null));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      localStorage.removeItem("token");
      dispatch(setUser(null));
      navigate("/auth/login");
    } catch (error) {
      console.error("Logout error:", error);
      localStorage.removeItem("token");
      dispatch(setUser(null));
      navigate("/auth/login");
    }
  };

  const handleForgotPassword = async (data) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      const res = await forgotPasswordUser(data);
      toast.success(res?.message || "Reset link sent to your email!");
      return res;
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to send reset link";
      dispatch(setError(message));
      toast.error(message);
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleResetPassword = async (data) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      const res = await resetPasswordUser(data);
      toast.success(res?.message || "Password reset successful! Please log in.");
      navigate("/auth/login");
      return res;
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to reset password";
      dispatch(setError(message));
      toast.error(message);
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };

  return {
    handleRegister,
    register,
    handleSubmit,
    watch,
    errors,
    isSubmitting,
    showConfirmPassword,
    showPassword,
    setShowConfirmPassword,
    setShowPassword,
    handleLogin,
    handleForgotPassword,
    handleResetPassword,
    navigate,
    reset,
    handleGetMe,
    handleLogout,
    sellerExists,
    checkingSeller,
  };
};
