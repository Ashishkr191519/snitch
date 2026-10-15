import React, { useState } from "react";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  X,
  Package,
  LogOut,
  LayoutDashboard,
  Phone,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { useAuth } from "../../auth/hook/useAuth";

const Navbar = ({ wishlist = [], searchQuery = "", onSearch }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { handleLogout } = useAuth();

  const cart = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  const [showSearch, setShowSearch] = useState(false);
  const [localQuery, setLocalQuery] = useState("");
  const [showProfileMenu, setShowProfileMenu] = useState(false);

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
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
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
    { label: "Shop", path: "/home" },
    { label: "Men", path: "/home/mens" },
    { label: "Women", path: "/home/womens" },
    { label: "Kids", path: "/home/kids" },
  ];

  const isActive = (item) => {
    return location.pathname === item.path;
  };

  return (
    <div className="bg-[#f9f9f9]/90 backdrop-blur-md border-b border-[#ececeb] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* ==================== LEFT: LOGO ==================== */}
          <div className="flex-shrink-0">
            <button
              onClick={() => navigate("/home")}
              className="text-xl md:text-2xl font-bold tracking-widest text-[#222222] font-serif uppercase cursor-pointer bg-transparent border-none p-0"
            >
              SNITCH
            </button>
          </div>

          {/* ==================== CENTER: NAV LINKS ==================== */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const active = isActive(item);
              return (
                <button
                  key={item.label}
                  onClick={() => navigate(item.path)}
                  className={`text-xs uppercase tracking-widest transition-colors duration-300 cursor-pointer bg-transparent border-none py-1 relative ${active ? "text-emerald-700 font-semibold" : "text-[#222222] hover:text-emerald-700"
                    }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-emerald-700" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* ==================== RIGHT: ICONS ==================== */}
          <div className="flex items-center space-x-1 sm:space-x-3">
            {/* Search Toggle */}
            <button
              type="button"
              aria-label="Search"
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 text-[#222222] hover:text-emerald-700 transition-colors duration-300"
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

            {/* Profile Dropdown Container */}
            <div className="relative ml-1">
              <button
                type="button"
                aria-label="Profile"
                title={user ? `${user.fullname || user.email}` : "Sign In"}
                onClick={() => {
                  if (!user) {
                    navigate("/auth/login");
                  } else {
                    setShowProfileMenu((prev) => !prev);
                  }
                }}
                className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-emerald-700 transition-colors duration-300 cursor-pointer"
              >
                <User size={16} strokeWidth={1.8} />
              </button>

              {/* Profile Dropdown Menu */}
              {showProfileMenu && user && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowProfileMenu(false)}
                  />

                  <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white p-2 shadow-2xl border border-gray-100 z-50 animate-fadeIn">
                    {/* User Info Header */}
                    <div className="border-b border-gray-100 p-3">
                      <p className="font-semibold text-sm truncate text-black">
                        {user.fullname || "User"}
                      </p>
                      <p className="text-xs text-gray-500 truncate mt-0.5">
                        {user.email}
                      </p>
                      {user.contact && (
                        <p className="text-[11px] text-gray-600 mt-1.5 flex items-center gap-1.5">
                          <Phone size={12} className="text-gray-400" />
                          +91 {user.contact}
                        </p>
                      )}
                      <span className="inline-block mt-2 px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold rounded bg-gray-100 text-gray-700">
                        {user.role === "seller" ? "Seller Account" : "Buyer Account"}
                      </span>
                    </div>

                    {/* Navigation Links */}
                    <div className="py-1">
                      <button
                        type="button"
                        onClick={() => {
                          setShowProfileMenu(false);
                          navigate("/home/orders");
                        }}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition text-left"
                      >
                        <Package size={15} />
                        <span>My Orders & Tracking</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowProfileMenu(false);
                          navigate("/home/wishlist");
                        }}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition text-left"
                      >
                        <Heart size={15} />
                        <span>My Wishlist ({wishlist?.length || 0})</span>
                      </button>

                      {user.role === "seller" && (
                        <button
                          type="button"
                          onClick={() => {
                            setShowProfileMenu(false);
                            navigate("/seller/dashboard");
                          }}
                          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition text-left"
                        >
                          <LayoutDashboard size={15} />
                          <span>Seller Dashboard</span>
                        </button>
                      )}
                    </div>

                    {/* Logout Button */}
                    <div className="border-t border-gray-100 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setShowProfileMenu(false);
                          handleLogout();
                        }}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition text-left"
                      >
                        <LogOut size={15} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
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
