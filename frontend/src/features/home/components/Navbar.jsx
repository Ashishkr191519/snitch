import React, { useState } from "react";
import { Search, Heart, ShoppingBag, User, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import { useSelector } from "react-redux";

const Navbar = ({ wishlist = [], searchQuery = "", onSearch }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  const [showSearch, setShowSearch] = useState(false);
  const [localQuery, setLocalQuery] = useState("");

  // Homepage passes onSearch (live filtering). Other pages fall back to local state + navigate.
  const searchValue = onSearch ? searchQuery : localQuery;

  const handleSearchChange = (value) => {
    if (onSearch) {
      onSearch(value);
    } else {
      setLocalQuery(value);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();

    if (onSearch) {
      // Already on homepage -> scroll to the products
      document
        .getElementById("catalog")
        ?.scrollIntoView({ behavior: "smooth" });
    } else if (searchValue.trim()) {
      navigate(`/home?search=${encodeURIComponent(searchValue.trim())}`);
      setShowSearch(false);
    }
  };

  const closeSearch = () => {
    handleSearchChange("");
    setShowSearch(false);
  };

  const navItems = [
    {
      label: "Shop",
      path: "/home",
    },
    {
      label: "Men",
      path: "/home/mens",
    },
    {
      label: "Women",
      path: "/home/womens",
    },
    {
      label: "Kids",
      path: "/home/kids",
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

          <nav className="hidden md:flex items-center gap-7 lg:gap-9 font-semibold">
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
              onClick={() => (showSearch ? closeSearch() : setShowSearch(true))}
              className={`p-2 transition-colors duration-300 no-underline ${
                showSearch
                  ? "text-emerald-700"
                  : "text-[#222222] hover:text-emerald-700"
              }`}
            >
              <Search size={19} strokeWidth={1.8} />
            </button>

            {/* Wishlist */}
            <button
              onClick={() => navigate("/home/wishlist")}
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
                {cart?.length || 0}
              </span>
            </button>

            {/* Profile */}
            <button
              type="button"
              aria-label="Profile"
              title={user ? `${user.fullname || user.email} (${user.role})` : "Sign In"}
              onClick={() => {
                if (!user) {
                  navigate("/auth/login");
                } else if (user.role === "seller") {
                  navigate("/seller/dashboard");
                } else {
                  navigate("/home");
                }
              }}
              className="hidden sm:flex ml-1 w-8 h-8 rounded-full bg-black text-white items-center justify-center hover:bg-emerald-700 transition-colors duration-300 no-underline cursor-pointer"
            >
              <User size={16} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* ==================== SEARCH BAR ==================== */}

        {showSearch && (
          <form onSubmit={handleSearchSubmit} className="pb-3">
            <div className="relative">
              <Search
                size={16}
                strokeWidth={1.8}
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#222222]"
              />

              <input
                type="text"
                autoFocus
                value={searchValue}
                onChange={(e) => handleSearchChange(e.target.value)}
                onKeyDown={(e) => e.key === "Escape" && closeSearch()}
                placeholder="Search styles..."
                className="w-full bg-[#edeeef] text-[#222222] text-sm py-2.5 pl-9 pr-10 rounded-lg outline-none placeholder:text-[#555555] focus:ring-1 focus:ring-emerald-700"
              />

              <button
                type="button"
                aria-label="Close search"
                onClick={closeSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#222222] hover:text-emerald-700 transition-colors"
              >
                <X size={16} strokeWidth={1.8} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Navbar;
