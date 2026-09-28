import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useAuth } from "../hook/useAuth";
import GooleButton from "../components/GooleButton";

const Register = () => {
  const {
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
  } = useAuth();

  const password = watch("password");

  return (
    <div className="min-h-screen w-full bg-[#f8f9fa] flex flex-col lg:flex-row">
      {/* ================= LEFT IMAGE ================= */}

      <div className="relative w-full lg:w-[46%] min-h-70 lg:min-h-screen overflow-hidden bg-black">
        <img
          src="/screen2.png"
          alt="SNITCH fashion collection"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />

        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/10 to-black/75" />

        {/* Logo */}
        <div className="relative z-10 p-6 sm:p-8 lg:p-12">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            SNITCH
          </h2>

          <p className="mt-1 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-white/75">
            Menswear & Atelier
          </p>
        </div>

        {/* Bottom information */}
        <div className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-between p-6 sm:p-8 lg:p-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />

            <span className="text-[10px] uppercase tracking-wider text-white">
              Autumn / Winter Collection
            </span>
          </div>

          <span className="hidden text-[10px] uppercase tracking-widest text-white/60 sm:block">
            Edition № 24
          </span>
        </div>
      </div>

      {/* ================= RIGHT FORM ================= */}

      <div className="flex w-full items-center justify-center overflow-y-auto bg-white px-5 py-10 sm:px-8 md:px-12 lg:w-[54%] lg:px-14 xl:px-16">
        <div className="w-full max-w-[500px]">
          {/* Mobile Logo */}
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <span className="text-2xl font-semibold tracking-tight">
              SNITCH
            </span>

            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
              Atelier
            </span>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
              Create your account
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Join SNITCH and start shopping your favorite styles.
            </p>
          </div>

          {/* ================= FORM ================= */}

          <div className="flex flex-col gap-4 ">
            <form
              onSubmit={handleSubmit(handleRegister)}
              className="space-y-5"
              noValidate
            >
              {/* FULL NAME */}

              <div>
                <label
                  htmlFor="FullName"
                  className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gray-800"
                >
                  Full Name
                </label>

                <input
                  id="fullname"
                  type="text"
                  placeholder="Enter your full name"
                  {...register("fullname", {
                    required: "Full name is required",

                    minLength: {
                      value: 3,
                      message: "Full name must be at least 3 characters",
                    },

                    validate: (value) =>
                      value.trim().length >= 3 ||
                      "Please enter a valid full name",
                  })}
                  className={`h-12 w-full rounded-lg bg-gray-100 px-4 text-sm text-gray-900 outline-none placeholder:text-gray-400 transition focus:bg-white focus:ring-1 ${
                    errors.fullname
                      ? "ring-1 ring-red-500"
                      : "focus:ring-gray-300"
                  }`}
                />

                {errors.fullname && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.fullname.message}
                  </p>
                )}
              </div>

              {/* EMAIL */}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gray-800"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  {...register("email", {
                    required: "Email is required",

                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email address",
                    },
                  })}
                  className={`h-12 w-full rounded-lg bg-gray-100 px-4 text-sm text-gray-900 outline-none placeholder:text-gray-400 transition focus:bg-white focus:ring-1 ${
                    errors.email ? "ring-1 ring-red-500" : "focus:ring-gray-300"
                  }`}
                />

                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* CONTACT */}

              <div>
                <label
                  htmlFor="contact"
                  className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gray-800"
                >
                  Contact Number
                </label>

                <div
                  className={`flex h-12 w-full overflow-hidden rounded-lg bg-gray-100 ${
                    errors.contact
                      ? "ring-1 ring-red-500"
                      : "focus-within:ring-1 focus-within:ring-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-2 border-r border-gray-200 bg-gray-200/60 px-4">
                    <span className="text-base">🇮🇳</span>

                    <span className="text-sm font-medium text-gray-800">
                      +91
                    </span>
                  </div>

                  <input
                    id="contact"
                    type="tel"
                    maxLength={10}
                    placeholder="Enter your contact number"
                    {...register("contact", {
                      required: "Contact number is required",

                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: "Enter a valid 10-digit mobile number",
                      },
                    })}
                    className="min-w-0 flex-1 bg-transparent px-3.5 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                  />
                </div>

                {errors.contact && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.contact.message}
                  </p>
                )}
              </div>

              {/* PASSWORDS */}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* PASSWORD */}

                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gray-800"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create your password"
                      {...register("password", {
                        required: "Password is required",

                        minLength: {
                          value: 6,
                          message: "Password must be at least 6 characters",
                        },
                      })}
                      className={`h-12 w-full rounded-lg bg-gray-100 pl-4 pr-11 text-sm text-gray-900 outline-none placeholder:text-gray-400 transition focus:bg-white focus:ring-1 ${
                        errors.password
                          ? "ring-1 ring-red-500"
                          : "focus:ring-gray-300"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-gray-900"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>

                  {errors.password && (
                    <p className="mt-1.5 text-xs text-red-500">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* CONFIRM PASSWORD */}

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gray-800"
                  >
                    Confirm Password
                  </label>

                  <div className="relative">
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      {...register("confirmPassword", {
                        required: "Please confirm your password",

                        validate: (value) =>
                          value === password || "Passwords do not match",
                      })}
                      className={`h-12 w-full rounded-lg bg-gray-100 pl-4 pr-11 text-sm text-gray-900 outline-none placeholder:text-gray-400 transition focus:bg-white focus:ring-1 ${
                        errors.confirmPassword
                          ? "ring-1 ring-red-500"
                          : "focus:ring-gray-300"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-gray-900"
                    >
                      {showConfirmPassword ? "Hide" : "Show"}
                    </button>
                  </div>

                  {errors.confirmPassword && (
                    <p className="mt-1.5 text-xs text-red-500">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>
              </div>

              {/* ACCOUNT TYPE */}

              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-800">
                  Account Type
                </p>

                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-gray-200 bg-gray-100 px-4 py-4 transition hover:bg-gray-200">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Register as Seller
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Enable this if you want to sell products on SNITCH
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    {...register("isSeller")}
                    className="h-5 w-5 cursor-pointer accent-black"
                  />
                </label>
              </div>
              {/* SUBMIT */}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-black text-sm font-medium text-white shadow-md transition hover:bg-gray-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Creating Account..." : "Create Account"}

                {!isSubmitting && <span>→</span>}
              </button>
            </form>

            <GooleButton />
          </div>

          {/* LOGIN */}

          <div className="mt-6 flex justify-center gap-1.5 text-sm text-gray-500">
            <span>Already have an account?</span>

            <Link
              to="/auth/login"
              className="font-semibold text-black underline-offset-4 hover:underline"
            >
              Login
            </Link>
          </div>

          {/* TERMS */}

          <div className="mt-8 border-t border-gray-100 pt-6 text-center">
            <p className="mx-auto max-w-sm text-xs leading-relaxed text-gray-400">
              By continuing, you agree to SNITCH's{" "}
              <a href="#" className="text-gray-700 hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-gray-700 hover:underline">
                Privacy Policy
              </a>
              .
            </p>

            <div className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-[10px] uppercase tracking-wider text-gray-500">
              <span>✓</span>
              Secure Sign Up
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
