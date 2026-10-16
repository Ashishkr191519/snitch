import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../hook/useAuth";
import GooleButton from "../components/GooleButton";
import { ArrowLeft, ShieldCheck, Eye, EyeOff, AlertCircle } from "lucide-react";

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
    navigate,
    sellerExists,
    checkingSeller,
  } = useAuth();

  const [formError, setFormError] = useState("");
  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      setFormError("");
      await handleRegister(data);
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        "Registration failed. Please check your information and try again.";
      setFormError(msg);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f8f9fa] flex flex-col lg:flex-row">
      {/* ================= LEFT SIDE: BRAND HERO BANNER ================= */}
      <div className="relative w-full lg:w-[46%] h-72 sm:h-80 md:h-96 lg:min-h-screen overflow-hidden bg-black shrink-0">
        <img
          src="/screen2.png"
          alt="SNITCH fashion collection"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top brightness-[0.95] contrast-[1.03]"
        />

        {/* Ambient Gradient Overlay (Keeps models' faces luminous and clear) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

        {/* Top Header: Brand & Back to Store */}
        <div className="relative z-10 flex items-center justify-between p-4 sm:p-6 lg:p-10">
          <div>
            <span className="text-base sm:text-2xl font-bold uppercase tracking-[0.2em] text-white font-serif drop-shadow-md">
              SNITCH
            </span>
            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-white/80 font-mono">
              Menswear & Atelier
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
              Autumn / Winter Collection
            </span>
          </div>

          <span className="text-[10px] tracking-widest text-white/60 font-mono">
            EDITION № 24
          </span>
        </div>
      </div>

      {/* ================= RIGHT SIDE: REGISTRATION FORM ================= */}
      <div className="flex w-full flex-1 items-center justify-center bg-white px-4 py-8 sm:px-10 lg:w-[54%] lg:px-14 xl:px-16 overflow-y-auto">
        <div className="w-full max-w-md sm:max-w-[480px]">
          {/* Header */}
          <header className="mb-6 sm:mb-7">
            <div className="mb-1 flex items-center justify-between">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
                Create an account
              </h1>
              <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                NEW MEMBER
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500">
              Join SNITCH to discover tailored fits & premium menswear.
            </p>
          </header>

          {/* Inline Error Alert */}
          {formError && (
            <div className="mb-4 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 shadow-xs">
              <AlertCircle size={15} className="shrink-0 text-red-500" />
              <span className="font-medium">{formError}</span>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col space-y-4 sm:space-y-4.5"
            noValidate
          >
            {/* FULL NAME */}
            <div className="flex flex-col space-y-1">
              <label
                htmlFor="fullname"
                className="text-[11px] font-bold uppercase tracking-wider text-gray-700 font-mono"
              >
                Full Name
              </label>
              <input
                id="fullname"
                type="text"
                placeholder="e.g. John Doe"
                {...register("fullname", {
                  required: "Full name is required",
                  minLength: {
                    value: 3,
                    message: "Full name must be at least 3 characters",
                  },
                  validate: (value) =>
                    value.trim().length >= 3 || "Please enter a valid full name",
                })}
                className={`h-11 sm:h-12 w-full rounded-xl border bg-gray-50 px-3.5 sm:px-4 text-xs sm:text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:bg-white ${
                  errors.fullname
                    ? "border-red-500 ring-1 ring-red-500"
                    : "border-gray-200 focus:border-black"
                }`}
              />
              {errors.fullname && (
                <p className="text-[11px] text-red-500 font-medium">
                  {errors.fullname.message}
                </p>
              )}
            </div>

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
                placeholder="name@example.com"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
                className={`h-11 sm:h-12 w-full rounded-xl border bg-gray-50 px-3.5 sm:px-4 text-xs sm:text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:bg-white ${
                  errors.email
                    ? "border-red-500 ring-1 ring-red-500"
                    : "border-gray-200 focus:border-black"
                }`}
              />
              {errors.email && (
                <p className="text-[11px] text-red-500 font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* CONTACT */}
            <div className="flex flex-col space-y-1">
              <label
                htmlFor="contact"
                className="text-[11px] font-bold uppercase tracking-wider text-gray-700 font-mono"
              >
                Contact Number
              </label>
              <div
                className={`flex h-11 sm:h-12 w-full overflow-hidden rounded-xl border bg-gray-50 transition focus-within:bg-white ${
                  errors.contact
                    ? "border-red-500 ring-1 ring-red-500"
                    : "border-gray-200 focus-within:border-black"
                }`}
              >
                <div className="flex items-center gap-1.5 border-r border-gray-200 bg-gray-100/80 px-3 sm:px-4 shrink-0">
                  <span className="text-sm">🇮🇳</span>
                  <span className="text-xs sm:text-sm font-semibold text-gray-700 font-mono">
                    +91
                  </span>
                </div>
                <input
                  id="contact"
                  type="tel"
                  maxLength={10}
                  placeholder="98765 43210"
                  {...register("contact", {
                    required: "Contact number is required",
                    pattern: {
                      value: /^[6-9]\d{9}$/,
                      message: "Enter a valid 10-digit Indian mobile number",
                    },
                  })}
                  className="min-w-0 flex-1 bg-transparent px-3 text-xs sm:text-sm text-gray-900 outline-none placeholder:text-gray-400 font-mono"
                />
              </div>
              {errors.contact && (
                <p className="text-[11px] text-red-500 font-medium">
                  {errors.contact.message}
                </p>
              )}
            </div>

            {/* PASSWORDS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
              {/* PASSWORD */}
              <div className="flex flex-col space-y-1">
                <label
                  htmlFor="password"
                  className="text-[11px] font-bold uppercase tracking-wider text-gray-700 font-mono"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Min. 6 chars"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "At least 6 characters required",
                      },
                    })}
                    className={`h-11 sm:h-12 w-full rounded-xl border bg-gray-50 pl-3.5 pr-10 text-xs sm:text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:bg-white ${
                      errors.password
                        ? "border-red-500 ring-1 ring-red-500"
                        : "border-gray-200 focus:border-black"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition cursor-pointer p-1"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-[11px] text-red-500 font-medium">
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
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter password"
                    {...register("confirmPassword", {
                      required: "Please confirm your password",
                      validate: (value) =>
                        value === password || "Passwords do not match",
                    })}
                    className={`h-11 sm:h-12 w-full rounded-xl border bg-gray-50 pl-3.5 pr-10 text-xs sm:text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:bg-white ${
                      errors.confirmPassword
                        ? "border-red-500 ring-1 ring-red-500"
                        : "border-gray-200 focus:border-black"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition cursor-pointer p-1"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-[11px] text-red-500 font-medium">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>
            </div>

            {/* SELLER ACCOUNT TOGGLE */}
            {sellerExists ? (
              <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-100/80 p-3 sm:p-3.5 opacity-75 cursor-not-allowed">
                <div className="pr-3">
                  <div className="flex items-center gap-2">
                    <p className="text-xs sm:text-sm font-semibold text-gray-700">
                      Store Owner (Seller)
                    </p>
                    <span className="text-[10px] font-mono uppercase bg-neutral-200 text-neutral-800 px-2 py-0.5 rounded-full font-semibold">
                      Registered
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-gray-500">
                    Store owner slot claimed. Only buyer accounts are permitted.
                  </p>
                </div>
                <input
                  type="checkbox"
                  disabled
                  checked={false}
                  readOnly
                  className="h-4.5 w-4.5 rounded cursor-not-allowed accent-gray-400 shrink-0"
                />
              </div>
            ) : (
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-3 sm:p-3.5 transition hover:bg-emerald-50 hover:border-emerald-300">
                <div className="pr-3">
                  <div className="flex items-center gap-2">
                    <p className="text-xs sm:text-sm font-semibold text-gray-900">
                      Register as Store Owner (Seller)
                    </p>
                    <span className="text-[10px] font-mono uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                      Available
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-gray-500">
                    Claim single store owner privileges to manage atelier products
                  </p>
                </div>
                <input
                  type="checkbox"
                  {...register("isSeller")}
                  className="h-4.5 w-4.5 rounded cursor-pointer accent-black shrink-0"
                />
              </label>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 flex h-11 sm:h-12 w-full items-center justify-center gap-2 rounded-xl bg-black text-xs sm:text-sm font-semibold uppercase tracking-wider text-white shadow-md transition hover:bg-neutral-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <span>→</span>
                </>
              )}
            </button>
          </form>

          {/* DIVIDER */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-[11px] uppercase tracking-wider text-gray-400 font-mono">
              or continue with
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* GOOGLE SIGN IN */}
          <GooleButton />

          {/* LOGIN LINK */}
          <p className="mt-5 text-center text-xs sm:text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              to="/auth/login"
              className="font-semibold text-black underline-offset-4 hover:underline"
            >
              Sign In
            </Link>
          </p>

          {/* FOOTER & SECURITY BADGE */}
          <div className="mt-6 border-t border-gray-100 pt-5 text-center">
            <p className="mx-auto max-w-sm text-[11px] leading-relaxed text-gray-400">
              By registering, you agree to SNITCH's{" "}
              <a href="#" className="text-gray-700 hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-gray-700 hover:underline">
                Privacy Policy
              </a>
              .
            </p>

            <div className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full bg-gray-50 px-3 py-1 text-[10px] uppercase tracking-widest text-gray-500 border border-gray-100">
              <ShieldCheck size={12} className="text-emerald-600" />
              <span>256-Bit SSL Encrypted Sign Up</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
