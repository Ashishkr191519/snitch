import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import "./App.css";

const App = () => {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const handleContinueShopping = () => {
    if (!user) {
      navigate("/home/explore");
      return;
    }
    if (user.role === "seller") {
      navigate("/seller/dashboard");
      return;
    }
    navigate("/home/explore");
  };

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#0b0c0e] font-sans text-white">
      {/* Background Image & Atmospheric Gradients */}
      <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
        <img
          src="/screen 3.png"
          alt="SNITCH Campaign"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-top sm:object-[center_20%] lg:object-center animate-fade-scale"
        />

        {/* Top & Bottom Cinematic Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/90" />

        {/* Radial Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.65)_100%)]" />
      </div>

      {/* Top Header: Season & Collection */}
      <header className="relative z-10 flex w-full items-center justify-between px-5 pt-5 sm:px-12 sm:pt-10 animate-fade-in">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
          <span className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 font-mono">
            AUTUMN / WINTER 2025
          </span>
        </div>

        <div className="text-[9px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-white/60 font-mono">
          COLLECTION Nº 24
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="relative z-10 mx-auto flex h-[calc(100dvh-120px)] sm:h-[calc(100dvh-130px)] w-full max-w-4xl flex-col items-center justify-center px-4 sm:px-6 text-center">
        {/* Category Label */}
        <div className="mb-2 sm:mb-4 animate-fade-up">
          <span className="inline-block border-b border-white/30 pb-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-white/90">
            AUTHENTIC MENSWEAR & ATELIER
          </span>
        </div>

        {/* Brand Hero Heading (Responsive Tracking to prevent mobile wrap) */}
        <h1 className="select-none pl-[0.18em] sm:pl-[0.3em] font-display text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-[0.18em] sm:tracking-[0.3em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)] animate-fade-up">
          SNITCH
        </h1>

        {/* Tagline */}
        <p className="mt-2 sm:mt-5 max-w-md text-sm sm:text-xl md:text-2xl font-light italic tracking-wide text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] animate-fade-up">
          Wear Your Statement.
        </p>

        {/* Call to Actions */}
        <div className="mt-7 sm:mt-11 flex flex-col items-center gap-3 animate-fade-up w-full max-w-xs sm:max-w-none">
          <button
            type="button"
            onClick={handleContinueShopping}
            className="group w-full sm:w-auto inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-white px-7 sm:px-12 py-3.5 sm:py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-neutral-950 shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 ease-out hover:scale-[1.02] hover:bg-neutral-100 active:scale-[0.98]"
            aria-label="Continue Shopping"
          >
            <span>Explore Collection</span>
            <svg
              className="h-4 w-4 transform text-neutral-950 transition-transform duration-300 ease-out group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>

          {!user && (
            <button
              type="button"
              onClick={() => navigate("/auth/login")}
              className="text-[11px] font-medium text-white/70 hover:text-white transition tracking-wider uppercase underline-offset-4 hover:underline cursor-pointer pt-1"
            >
              Already a member? Sign In
            </button>
          )}
        </div>
      </main>

      {/* Bottom Footer Information */}
      <footer className="absolute bottom-0 left-0 z-10 flex w-full items-center justify-between px-5 pb-5 sm:px-12 sm:pb-8 text-[9px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-white/50 animate-fade-in">
        <div>QUIET LUXURY ATELIER</div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-white/70">GLOBAL FLAGSHIP STORE</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
