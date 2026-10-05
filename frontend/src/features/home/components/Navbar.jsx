import React from "react";
import { Search, Heart, ShoppingBag, User } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import { useSelector } from "react-redux";
  

const Navbar = ({ wishlist = [] }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart.items);

  const navItems = [
    {
      label: "Shop",
      path: "/home",
    },
    {
      label: "New Arrivals",
      path: "/home?category=new",
    },
    {
      label: "Men",
      path: "/home?category=men",
    },
    {
      label: "Women",
      path: "/home?category=women",
    },
    {
      label: "Collections",
      path: "/home#lookbook",
    },
  ];

  // Check which navbar item is currently active
  const isActive = (item) => {
    const searchParams = new URLSearchParams(location.search);

    // Shop
    if (item.label === "Shop") {
      return (
        location.pathname === "/home" && !location.search && !location.hash
      );
    }

    // New Arrivals
    if (item.label === "New Arrivals") {
      return (
        location.pathname === "/home" && searchParams.get("category") === "new"
      );
    }

    // Men
    if (item.label === "Men") {
      return (
        location.pathname === "/home" && searchParams.get("category") === "men"
      );
    }

    // Women
    if (item.label === "Women") {
      return (
        location.pathname === "/home" &&
        searchParams.get("category") === "women"
      );
    }

    // Collections
    if (item.label === "Collections") {
      return location.pathname === "/home" && location.hash === "#lookbook";
    }

    return false;
  };

  return (
    <div className="w-full bg-[#f8f9fa]/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-5 lg:px-6">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* ==================== LOGO ==================== */}

          <div className="flex items-center">
            <button
              type="button"
              onClick={() => navigate("/home")}
              className="text-2xl font-display font-semibold tracking-wide tracking-tight text-[#111111] transition-colors duration-300 no-underline"
            >
              SNITCH
            </button>
          </div>

          {/* ==================== DESKTOP NAVIGATION ==================== */}

          <nav className="hidden md:flex items-center gap-7 lg:gap-9">
            {navItems.map((item) => {
              const active = isActive(item);

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`
          group relative py-2 text-sm no-underline
          transition-colors duration-300
          ${
            active
              ? "text-emerald-700"
              : "text-[#222222] hover:text-emerald-700"
          }
        `}
                >
                  {item.label}

                  {/* Hover Underline Only */}
                  <span
                    className="
            absolute left-0 bottom-0
            h-[2px] w-0
            bg-emerald-700
            rounded-full
            opacity-0
            group-hover:w-full
            group-hover:opacity-100
            transition-all duration-300 ease-out
          "
                  />
                </button>
              );
            })}
          </nav>

          {/* ==================== ACTIONS ==================== */}

          <div className="flex items-center gap-1">
            {/* Search */}
            <button
              type="button"
              aria-label="Search"
              className="p-2 text-[#222222] hover:text-emerald-700 transition-colors duration-300 no-underline"
            >
              <Search size={19} strokeWidth={1.8} />
            </button>

            {/* Wishlist */}
            <button
              type="button"
              aria-label="Wishlist"
              className="p-2 relative text-[#222222] hover:text-emerald-700 transition-colors duration-300 no-underline"
            >
              <Heart size={19} strokeWidth={1.8} />

              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-black text-white text-[9px] rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag */}
            <button
              onClick={() => navigate("/home/cart")}
              type="button"
              aria-label="Shopping bag"
              className="p-2 relative text-[#222222] hover:text-emerald-700 transition-colors duration-300 no-underline"
            >
              <ShoppingBag size={19} strokeWidth={1.8} />

              <span className="absolute top-0 right-0 w-4 h-4 bg-black text-white text-[9px] rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            </button>

            {/* Profile */}
            <button
              type="button"
              aria-label="Profile"
              className="hidden sm:flex ml-1 w-8 h-8 rounded-full bg-black text-white items-center justify-center hover:bg-emerald-700 transition-colors duration-300 no-underline"
            >
              <User size={16} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
