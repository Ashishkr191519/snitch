import { useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { useAuth } from "../hook/useAuth";
import GooleButton from "../components/GooleButton";
import { ArrowLeft, Lock } from "lucide-react";

const Login = () => {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    showPassword,
    setShowPassword,
    handleLogin,
    navigate,
  } = useAuth();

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

        {/* Ambient Gradient Overlay (Keeps model face luminous and clear) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

        {/* Top Header: Brand & Back to Store */}
        <div className="relative z-10 flex items-center justify-between p-4 sm:p-6 lg:p-10">
          <div>
            <span className="text-base sm:text-2xl font-bold uppercase tracking-[0.2em] text-white font-serif drop-shadow-md">
              SNITCH
            </span>
            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-white/80 font-mono">
              Authentic Menswear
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
              Curated Essentials / 2025
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-white/60 font-mono">
            AUTUMN · WINTER
          </span>
        </div>
      </div>

      {/* ================= RIGHT SIDE: LOGIN FORM ================= */}
      <div className="flex w-full flex-1 items-center justify-center bg-white px-4 py-8 sm:px-10 lg:w-[54%] lg:px-16">
        <div className="w-full max-w-md">
          {/* Form Header */}
          <header className="mb-6 sm:mb-8">
            <div className="mb-1 flex items-center justify-between">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
                Welcome back
              </h1>
              <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                EST. 2019
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500">
              Sign in to manage your orders and personalized style bag.
            </p>
          </header>

          {/* Login Form */}
          <form
            onSubmit={handleSubmit(handleLogin)}
            className="flex flex-col space-y-4 sm:space-y-5"
            noValidate
          >
            {/* EMAIL */}
            <div className="flex flex-col space-y-1">
              <label
                htmlFor="email"
                className="text-[11px] font-bold uppercase tracking-wider text-gray-700 font-mono"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
                className={`h-11 sm:h-12 w-full rounded-xl bg-gray-50 border border-gray-200 px-3.5 sm:px-4 text-xs sm:text-sm text-gray-900 outline-none placeholder:text-gray-400 transition focus:bg-white focus:ring-2 focus:ring-black/10 focus:border-black ${
                  errors.email ? "border-red-500 ring-1 ring-red-500" : ""
                }`}
              />

              {errors.email && (
                <p className="text-[11px] text-red-500 mt-0.5">{errors.email.message}</p>
              )}
            </div>

            {/* PASSWORD */}
            <div className="flex flex-col space-y-1">
              <label
                htmlFor="password"
                className="text-[11px] font-bold uppercase tracking-wider text-gray-700 font-mono"
              >
                Password
              </label>

              <div className="relative flex items-center">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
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
                  className="absolute right-3 p-1 text-xs font-semibold text-gray-500 hover:text-black cursor-pointer"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.password && (
                <p className="text-[11px] text-red-500 mt-0.5">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* REMEMBER & FORGOT */}
            <div className="flex items-center justify-between pt-0.5 text-xs sm:text-sm">
              <label className="flex cursor-pointer select-none items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  {...register("rememberMe")}
                  className="h-4 w-4 cursor-pointer accent-black rounded"
                />
                <span>Remember me</span>
              </label>

              <Link
                to="/auth/forgot-password"
                className="text-xs font-medium text-black hover:underline underline-offset-4"
              >
                Forgot Password?
              </Link>
            </div>

            {/* LOGIN BUTTON */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-11 sm:h-12 w-full items-center justify-center gap-2 rounded-xl bg-black text-xs sm:text-sm font-bold tracking-wide text-white shadow-xs transition hover:bg-neutral-800 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
              >
                <span>{isSubmitting ? "Signing In..." : "Sign In"}</span>
                {!isSubmitting && <span>→</span>}
              </button>
            </div>
          </form>

          {/* OR DIVIDER */}
          <div className="relative my-6 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="h-[1px] w-full bg-gray-200" />
            </div>
            <span className="relative bg-white px-3 text-[11px] uppercase tracking-wider text-gray-400 font-mono">
              or continue with
            </span>
          </div>

          {/* GOOGLE AUTH BUTTON */}
          <GooleButton />

          {/* CREATE ACCOUNT LINK */}
          <div className="mt-6 text-center">
            <p className="text-xs sm:text-sm text-gray-500">
              Don't have an account?
              <Link
                to="/auth/register"
                className="ml-1 font-bold text-black underline-offset-4 hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>

          {/* SECURITY ASSURANCE */}
          <div className="mt-7 flex items-center justify-center gap-1.5 text-gray-400 text-[11px]">
            <Lock size={12} className="text-gray-500" />
            <span>256-bit SSL Encrypted & Authenticated</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
