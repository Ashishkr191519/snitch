import { useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { useAuth } from "../hook/useAuth";

const Login = () => {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    showPassword,
    setShowPassword,
    handleLogin,
    navigate
  } = useAuth();

  return (
    <div className="min-h-screen w-full bg-[#f8f9fa] flex flex-col lg:flex-row">
      {/* ================= LEFT SIDE ================= */}

      <div className="relative w-full lg:w-[46%] min-h-[260px] sm:min-h-[340px] lg:min-h-screen overflow-hidden bg-black">
        <img
          src="/screen.png"
          alt="SNITCH fashion campaign"
          className="absolute inset-0 h-full w-full object-cover object-center lg:object-top brightness-[0.92] contrast-[1.04]"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/60 pointer-events-none" />

        {/* Brand */}
        <div className="relative z-10 flex flex-col items-start gap-1 p-6 sm:p-8 lg:p-12">
          <span className="text-xl sm:text-2xl font-semibold uppercase tracking-[0.25em] text-white">
            SNITCH
          </span>

          <span className="text-[10px] uppercase tracking-[0.28em] text-white/80">
            Authentic Menswear
          </span>
        </div>

        {/* Bottom Badge */}
        <div className="relative z-10 mt-auto flex items-center justify-between p-6 sm:p-8 lg:absolute lg:bottom-0 lg:left-0 lg:right-0 lg:p-12">
          <div className="flex items-center gap-2 rounded-lg bg-black/40 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />

            <span className="text-[10px] uppercase tracking-[0.2em] text-white">
              Curated Essentials / 2025
            </span>
          </div>

          <span className="hidden text-[10px] tracking-widest text-white/60 sm:inline-block">
            AUTUMN · WINTER
          </span>
        </div>
      </div>

      {/* ================= RIGHT SIDE ================= */}

      <div className="flex w-full flex-1 items-center justify-center bg-white px-6 py-10 sm:px-10 lg:w-[54%] lg:px-16">
        <div className="w-full max-w-[480px]">
          {/* Header */}

          <header className="mb-8">
            <div className="mb-2 flex items-center justify-between">
              <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                Welcome back
              </h1>

              <span className="text-[11px] uppercase tracking-widest text-gray-500">
                EST. 2019
              </span>
            </div>

            <p className="text-sm text-gray-500">
              Login to continue shopping with SNITCH.
            </p>
          </header>

          {/* ================= LOGIN FORM ================= */}

          <form
            onSubmit={handleSubmit(handleLogin)}
            className="flex flex-col space-y-5"
            noValidate
          >
            {/* EMAIL */}

            <div className="flex flex-col space-y-1.5">
              <label
                htmlFor="email"
                className="text-[11px] font-medium uppercase tracking-wider text-gray-900"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                {...register("email", {
                  required: "Email is required",

                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
                className={`h-12 w-full rounded-lg bg-gray-100 px-4 text-sm text-gray-900 outline-none placeholder:text-gray-400 transition-all duration-150 focus:bg-white focus:ring-1 ${
                  errors.email ? "ring-1 ring-red-500" : "focus:ring-gray-300"
                }`}
              />

              {errors.email && (
                <p className="text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* PASSWORD */}

            <div className="flex flex-col space-y-1.5">
              <label
                htmlFor="password"
                className="text-[11px] font-medium uppercase tracking-wider text-gray-900"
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
                  className={`h-12 w-full rounded-lg bg-gray-100 pl-4 pr-14 text-sm text-gray-900 outline-none placeholder:text-gray-400 transition-all duration-150 focus:bg-white focus:ring-1 ${
                    errors.password
                      ? "ring-1 ring-red-500"
                      : "focus:ring-gray-300"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3.5 p-1 text-xs text-gray-500 transition-colors hover:text-black"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.password && (
                <p className="text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* REMEMBER + FORGOT */}

            <div className="flex items-center justify-between pt-1">
              <label className="flex cursor-pointer select-none items-center gap-2.5">
                <input
                  type="checkbox"
                  {...register("rememberMe")}
                  className="h-4 w-4 cursor-pointer accent-black"
                />

                <span className="text-sm text-gray-500">Remember me</span>
              </label>

              <Link
                to="/forgot-password"
                className="text-sm text-gray-900 underline-offset-4 transition-colors hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* LOGIN BUTTON */}

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-black text-sm font-medium tracking-wide text-white shadow-md transition-all duration-200 hover:bg-neutral-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{isSubmitting ? "Logging in..." : "Login"}</span>

                {!isSubmitting && <span>→</span>}
              </button>
            </div>
          </form>

          {/* ================= GOOGLE ================= */}

          <div className="relative my-7 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="h-[1px] w-full bg-gray-200" />
            </div>

            <span className="relative bg-white px-4 text-xs uppercase tracking-wider text-gray-400">
              or continue with
            </span>
          </div>

          <button
            type="button"
              onClick={() => window.location.href = "/api/auth/google"}
            className="group flex h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-900 transition-all duration-150 hover:bg-gray-200 hover:shadow-sm"
          >
            {/* Google Icon */}

            <svg
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:scale-105"
              viewBox="0 0 24 24"
            >
              <path
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"
                fill="#4285F4"
              />

              <path
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                fill="#34A853"
              />

              <path
                d="M5.28 14.27a7.195 7.195 0 0 1 0-4.54V6.58H1.25a11.97 11.97 0 0 0 0 10.84l4.03-3.15z"
                fill="#FBBC05"
              />

              <path
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                fill="#EA4335"
              />
            </svg>

            <span>Google</span>
          </button>

          {/* ================= REGISTER ================= */}

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Don't have an account?
              <Link
                to="/auth/register"
                className="ml-1 font-semibold text-gray-900 underline-offset-4 hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>

          {/* ================= SECURITY ================= */}

          <div className="mt-8 flex items-center justify-center gap-2 text-gray-500">
            <span className="text-sm">🔒</span>

            <span className="text-xs">
              256-bit SSL Secure Checkout & Sign In
            </span>
          </div>

          {/* ================= FOOTER ================= */}

          <div className="mt-4 flex items-center justify-center gap-3 text-xs text-gray-400">
            <Link to="/help" className="transition-colors hover:text-gray-900">
              Need Help?
            </Link>

            <span>•</span>

            <Link
              to="/privacy"
              className="transition-colors hover:text-gray-900"
            >
              Privacy Policy
            </Link>

            <span>•</span>

            <Link to="/terms" className="transition-colors hover:text-gray-900">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
