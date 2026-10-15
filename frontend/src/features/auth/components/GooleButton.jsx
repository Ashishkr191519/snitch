import React from "react";

const GooleButton = () => {
  const apiUrl = import.meta.env.VITE_API_URL || "";

  return (
    <div>
      <button
        type="button"
        onClick={() => (window.location.href = `${apiUrl}/api/auth/google`)}
        className="group flex h-11 sm:h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-gray-200 bg-gray-50 px-4 text-xs sm:text-sm font-semibold text-gray-800 transition hover:bg-gray-100 hover:border-gray-300"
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
    </div>
  );
};

export default GooleButton;
