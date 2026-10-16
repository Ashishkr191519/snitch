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

      const isResend =
        res?.message &&
        res.message.toLowerCase().includes("already registered");

      const successMessage = isResend
        ? res.message
        : "Registration successful! A verification link has been sent to your email. Please verify your account before logging in.";

      toast.success(successMessage, {
        autoClose: 7000,
      });

      reset();
      navigate("/auth/login", {
        state: {
          registeredEmail: payload.email,
          justRegistered: true,
        },
      });

      return res;
    } catch (error) {
      const message =
        error?.response?.data?.message || "Registration failed. Please try again.";

      dispatch(setError(message));
      toast.error(message, {
        autoClose: 5000,
      });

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
      toast.success(res?.message || "Logged in successfully! Welcome back.", {
        autoClose: 4000,
      });
      return res;
    } catch (error) {
      const status = error?.response?.status;
      const serverMessage = error?.response?.data?.message;

      let errorMessage = "Invalid credentials. Please check your email and password.";

      if (status === 403) {
        // Email not verified
        errorMessage =
          serverMessage ||
          "Please verify your email address. A verification link was sent to your inbox.";
        dispatch(setError(errorMessage));
        toast.warn(errorMessage, {
          autoClose: 6000,
        });
      } else if (status === 401) {
        // Invalid email or password
        errorMessage =
          serverMessage || "Invalid email or password. Please try again.";
        dispatch(setError(errorMessage));
        toast.error(errorMessage, {
          autoClose: 5000,
        });
      } else {
        errorMessage =
          serverMessage || "Unable to log in. Please try again later.";
        dispatch(setError(errorMessage));
        toast.error(errorMessage, {
          autoClose: 5000,
        });
      }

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
