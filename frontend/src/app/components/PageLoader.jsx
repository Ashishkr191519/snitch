import React from "react";

const PageLoader = () => {
  return (
    <div className="min-h-[60vh] w-full flex flex-col items-center justify-center p-8">
      <div className="flex flex-col items-center gap-4">
        {/* Brand Title */}
        <span className="text-xl sm:text-2xl font-bold tracking-[0.25em] uppercase text-neutral-900 select-none">
          SNITCH
        </span>

        {/* Minimalist Spinner */}
        <div className="relative w-8 h-8">
          <div className="w-8 h-8 rounded-full border-2 border-neutral-200" />
          <div className="absolute top-0 left-0 w-8 h-8 rounded-full border-2 border-black border-t-transparent animate-spin" />
        </div>

        <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium">
          Loading
        </span>
      </div>
    </div>
  );
};

export default PageLoader;
