import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { useForm } from "react-hook-form";
import { useAuth } from "../hook/useAuth";
import { ArrowLeft, Lock, AlertCircle, ArrowRight, Eye, EyeOff } from "lucide-react";

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const { handleResetPassword, navigate } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onBlur",
  });

  const passwordValue = watch("password");

  const onSubmit = async (data) => {
    if (!token) return;
    try {
      await handleResetPassword({
        token,
        password: data.password,
      });
    } catch (err) {
      // toast is handled in useAuth
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f8f9fa] flex flex-col lg:flex-row">
      {/* ================= LEFT SIDE: BRAND HERO BANNER ================= */}
      <div className="relative w-full lg:w-[46%] h-72 sm:h-80 md:h-96 lg:min-h-screen overflow-hidden bg-black shrink-0">
        <img
          src="/screen.png"
          alt="SNITCH fashion campaign"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top brightness-[0.95] contrast-[1.03]"
        />

        {/* Ambient Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

        {/* Top Header: Brand & Back to Store */}
        <div className="relative z-10 flex items-center justify-between p-4 sm:p-6 lg:p-10">
          <div>
            <span className="text-base sm:text-2xl font-bold uppercase tracking-[0.2em] text-white font-serif drop-shadow-md">
              SNITCH
            </span>
            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-white/80 font-mono">
              Password Security
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/home")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white text-xs font-medium border border-white/15 transition cursor-pointer shadow-sm"
          >
            <ArrowLeft size={13} />
            <span>Store</span>
          </button>
        </div>

        {/* Bottom Badge (Desktop Only) */}
        <div className="hidden lg:flex absolute bottom-0 left-0 right-0 z-10 items-center justify-between p-12">
          <div className="flex items-center gap-2 rounded-lg bg-black/50 px-3.5 py-1.5 backdrop-blur-md border border-white/10">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-white">
              Verified & Secure
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-white/60 font-mono">
            EST. 2019
          </span>
        </div>
      </div>

      {/* ================= RIGHT SIDE: FORM CONTAINER ================= */}
      <div className="flex w-full flex-1 items-center justify-center bg-white px-4 py-8 sm:px-10 lg:w-[54%] lg:px-16">
        <div className="w-full max-w-md">
          {!token ? (
            /* MISSING TOKEN STATE */
            <div className="text-center py-6 animate-fadeIn">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100 shadow-sm">
                <AlertCircle size={32} strokeWidth={2} />
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 mb-2">
                Invalid Reset Link
              </h1>

              <p className="text-xs sm:text-sm text-gray-600 mb-8 leading-relaxed">
                The password reset token is missing or malformed. Please request a new password reset link.
              </p>

              <Link
                to="/auth/forgot-password"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-black text-xs sm:text-sm font-bold text-white hover:bg-neutral-800 transition cursor-pointer"
              >
                <span>Request New Link</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            /* RESET PASSWORD FORM */
            <>
              {/* Header */}
              <header className="mb-6 sm:mb-8">
                <div className="mb-1 flex items-center justify-between">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
                    Set New Password
                  </h1>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                    RESET
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-500">
                  Please choose a strong password with at least 6 characters.
                </p>
              </header>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col space-y-4 sm:space-y-5"
                noValidate
              >
                {/* NEW PASSWORD */}
                <div className="flex flex-col space-y-1">
                  <label
                    htmlFor="password"
                    className="text-[11px] font-bold uppercase tracking-wider text-gray-700 font-mono"
                  >
                    New Password
                  </label>

                  <div className="relative flex items-center">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="At least 6 characters"
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 6,
                          message: "Password must be at least 6 characters",
                        },
                      })}
                      className={`h-11 sm:h-12 w-full rounded-xl bg-gray-50 border border-gray-200 pl-3.5 sm:pl-4 pr-12 text-xs sm:text-sm text-gray-900 outline-none placeholder:text-gray-400 transition focus:bg-white focus:ring-2 focus:ring-black/10 focus:border-black ${
                        errors.password ? "border-red-500 ring-1 ring-red-500" : ""
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label="Toggle password visibility"
                      className="absolute right-3 p-1 text-gray-400 hover:text-black cursor-pointer transition"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>

                  {errors.password && (
                    <p className="text-[11px] text-red-500 mt-0.5">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* CONFIRM PASSWORD */}
                <div className="flex flex-col space-y-1">
                  <label
                    htmlFor="confirmPassword"
                    className="text-[11px] font-bold uppercase tracking-wider text-gray-700 font-mono"
                  >
                    Confirm New Password
                  </label>

                  <div className="relative flex items-center">
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Repeat your new password"
                      {...register("confirmPassword", {
                        required: "Please confirm your password",
                        validate: (value) =>
                          value === passwordValue || "Passwords do not match",
                      })}
                      className={`h-11 sm:h-12 w-full rounded-xl bg-gray-50 border border-gray-200 pl-3.5 sm:pl-4 pr-12 text-xs sm:text-sm text-gray-900 outline-none placeholder:text-gray-400 transition focus:bg-white focus:ring-2 focus:ring-black/10 focus:border-black ${
                        errors.confirmPassword
                          ? "border-red-500 ring-1 ring-red-500"
                          : ""
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label="Toggle confirm password visibility"
                      className="absolute right-3 p-1 text-gray-400 hover:text-black cursor-pointer transition"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                  </div>

                  {errors.confirmPassword && (
                    <p className="text-[11px] text-red-500 mt-0.5">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                {/* SUBMIT BUTTON */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex h-11 sm:h-12 w-full items-center justify-center gap-2 rounded-xl bg-black text-xs sm:text-sm font-bold tracking-wide text-white shadow-xs transition hover:bg-neutral-800 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                  >
                    <Lock size={15} />
                    <span>
                      {isSubmitting ? "Updating Password..." : "Reset Password"}
                    </span>
                  </button>
                </div>
              </form>

              {/* BACK TO LOGIN */}
              <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                <Link
                  to="/auth/login"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-black transition"
                >
                  <ArrowLeft size={13} />
                  <span>Back to Sign In</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
