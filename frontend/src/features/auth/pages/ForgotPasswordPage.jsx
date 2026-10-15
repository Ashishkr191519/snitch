import { useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { useAuth } from "../hook/useAuth";
import { ArrowLeft, Mail, CheckCircle2, ArrowRight } from "lucide-react";

const ForgotPasswordPage = () => {
  const { handleForgotPassword, navigate } = useAuth();
  const [emailSent, setEmailSent] = useState(false);
  const [sentEmailAddress, setSentEmailAddress] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    try {
      await handleForgotPassword(data);
      setSentEmailAddress(data.email);
      setEmailSent(true);
    } catch (err) {
      // toast is already handled in useAuth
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
              Account Security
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
              Snitch Concierge & Security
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
          {emailSent ? (
            /* SUCCESS STATE */
            <div className="text-center py-6 animate-fadeIn">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shadow-sm">
                <CheckCircle2 size={32} strokeWidth={2} />
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 mb-2">
                Check Your Email
              </h1>

              <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed">
                We have sent a password reset link to{" "}
                <strong className="text-black font-semibold">{sentEmailAddress}</strong>.
                Please check your inbox and click the link to reset your password.
              </p>

              <div className="bg-gray-50 rounded-xl p-4 mb-8 text-left border border-gray-100">
                <p className="text-xs text-gray-500 leading-relaxed">
                  • Link is valid for <strong>15 minutes</strong>.
                  <br />
                  • If you don't see it, be sure to check your spam or promotions folder.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setEmailSent(false)}
                  className="w-full py-3 px-4 rounded-xl border border-gray-200 text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                >
                  Didn't receive email? Try again
                </button>

                <Link
                  to="/auth/login"
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-black text-xs sm:text-sm font-bold text-white hover:bg-neutral-800 transition cursor-pointer"
                >
                  <span>Return to Sign In</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ) : (
            /* INPUT FORM */
            <>
              {/* Header */}
              <header className="mb-6 sm:mb-8">
                <div className="mb-1 flex items-center justify-between">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
                    Forgot Password?
                  </h1>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                    RECOVERY
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-500">
                  Enter your registered email address and we'll send you a link to reset your password.
                </p>
              </header>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col space-y-4 sm:space-y-5"
                noValidate
              >
                {/* EMAIL INPUT */}
                <div className="flex flex-col space-y-1">
                  <label
                    htmlFor="email"
                    className="text-[11px] font-bold uppercase tracking-wider text-gray-700 font-mono"
                  >
                    Email Address
                  </label>

                  <div className="relative flex items-center">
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
                      className={`h-11 sm:h-12 w-full rounded-xl bg-gray-50 border border-gray-200 pl-3.5 sm:pl-4 pr-10 text-xs sm:text-sm text-gray-900 outline-none placeholder:text-gray-400 transition focus:bg-white focus:ring-2 focus:ring-black/10 focus:border-black ${
                        errors.email ? "border-red-500 ring-1 ring-red-500" : ""
                      }`}
                    />
                    <Mail
                      size={17}
                      className="absolute right-3.5 text-gray-400 pointer-events-none"
                    />
                  </div>

                  {errors.email && (
                    <p className="text-[11px] text-red-500 mt-0.5">
                      {errors.email.message}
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
                    <span>
                      {isSubmitting ? "Sending Reset Link..." : "Send Reset Link"}
                    </span>
                    {!isSubmitting && <span>→</span>}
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

export default ForgotPasswordPage;
