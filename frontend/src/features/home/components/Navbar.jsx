import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Search,
  Heart,
  ShoppingBag,
  User,
  Package,
  LogOut,
  LayoutDashboard,
  Phone,
  ChevronRight,
  Sparkles,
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

  const [showSearch, setShowSearch] = useState(() => Boolean(searchQuery));
  const [localQuery, setLocalQuery] = useState("");
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (searchQuery) {
      setShowSearch(true);
    }
  }, [searchQuery]);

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
    { label: "Shop All", path: "/home", badge: "All" },
    { label: "Collections", path: "/home/explore", badge: "Vibes" },
    { label: "Men", path: "/home/mens", badge: "Trending" },
    { label: "Women", path: "/home/womens", badge: "New" },
    { label: "Kids", path: "/home/kids", badge: "Popular" },
  ];

  const isActive = (item) => {
    return location.pathname === item.path;
  };

  const handleNavClick = (path) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      <div className="bg-[#f9f9f9]/90 backdrop-blur-md border-b border-[#ececeb] sticky top-0 z-40 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 md:h-16">

            {/* ==================== LEFT: HAMBURGER (MOBILE) + LOGO ==================== */}
            <div className="flex items-center gap-3">
              {/* 3 Lines Hamburger Menu Button (Mobile Only) */}
              <button
                type="button"
                aria-label="Open Navigation Menu"
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-1.5 -ml-1 text-[#222222] hover:text-black hover:bg-gray-200/60 rounded-lg transition-colors cursor-pointer"
              >
                <Menu size={22} strokeWidth={2} />
              </button>

              {/* Brand Logo */}
              <button
                onClick={() => navigate("/home")}
                className="text-xl md:text-2xl font-bold tracking-widest text-[#222222] font-serif uppercase cursor-pointer bg-transparent border-none p-0"
              >
                SNITCH
              </button>
            </div>

            {/* ==================== CENTER: DESKTOP NAV LINKS ==================== */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => {
                const active = isActive(item);
                return (
                  <button
                    key={item.label}
                    onClick={() => navigate(item.path)}
                    className={`text-xs uppercase tracking-widest transition-colors duration-300 cursor-pointer bg-transparent border-none py-1 relative ${active
                        ? "text-emerald-700 font-semibold"
                        : "text-[#222222] hover:text-emerald-700"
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
                className="p-2 text-[#222222] hover:text-emerald-700 transition-colors duration-300 cursor-pointer"
              >
                <Search size={19} strokeWidth={1.8} />
              </button>

              {/* Wishlist */}
              <button
                onClick={() => navigate("/home/wishlist")}
                type="button"
                aria-label="Wishlist"
                className="p-2 relative text-[#222222] hover:text-emerald-700 transition-colors duration-300 no-underline cursor-pointer"
              >
                <Heart size={19} strokeWidth={1.8} />
                {wishlist.length > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-black text-white text-[9px] rounded-full flex items-center justify-center font-bold">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Shopping Bag */}
              <button
                onClick={() => navigate("/home/cart")}
                type="button"
                aria-label="Shopping bag"
                className="p-2 relative text-[#222222] hover:text-emerald-700 transition-colors duration-300 no-underline cursor-pointer"
              >
                <ShoppingBag size={19} strokeWidth={1.8} />
                {cart?.length > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-black text-white text-[9px] rounded-full flex items-center justify-center font-bold">
                    {cart.length}
                  </span>
                )}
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
                  className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-emerald-700 transition-colors duration-300 cursor-pointer text-xs font-semibold"
                >
                  {user?.fullname ? user.fullname[0].toUpperCase() : <User size={16} strokeWidth={1.8} />}
                </button>

                {/* Profile Dropdown Menu (Desktop / Quick menu) */}
                {showProfileMenu && user && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowProfileMenu(false)}
                    />

                    <div className="absolute right-0 mt-2.5 w-64 rounded-xl bg-white shadow-2xl border border-gray-100 py-2 z-50 animate-fadeIn">
                      {/* User Info Header */}
                      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/70">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-black truncate max-w-[140px]">
                            {user.fullname || "User"}
                          </p>
                          <span className="px-2 py-0.5 rounded-full bg-black text-white text-[10px] font-medium uppercase tracking-wider">
                            {user.role || "Buyer"}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 truncate mt-0.5">
                          {user.email}
                        </p>
                        {user.contact && (
                          <p className="text-[11px] text-gray-400 mt-1 flex items-center gap-1 font-mono">
                            <Phone size={11} /> +91 {user.contact}
                          </p>
                        )}
                      </div>

                      {/* Nav Actions */}
                      <div className="p-1 space-y-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            setShowProfileMenu(false);
                            navigate("/home/orders");
                          }}
                          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition text-left cursor-pointer"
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
                          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition text-left cursor-pointer"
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
                            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition text-left cursor-pointer"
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
                          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition text-left cursor-pointer"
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
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#222222] hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <X size={16} strokeWidth={1.8} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* ==================== MOBILE SLIDE-OVER DRAWER (3-LINES MENU) ==================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Dark Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Panel Sliding From Left */}
          <div className="fixed top-0 bottom-0 left-0 w-[84%] max-w-sm bg-white shadow-2xl flex flex-col justify-between z-50 transform transition-transform duration-300 ease-out animate-in slide-in-from-left">

            {/* Top Section: Header & Links */}
            <div className="overflow-y-auto flex-1">
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-[#fbfbfb]">
                <div>
                  <span className="text-xl font-bold font-serif tracking-widest uppercase text-black">
                    SNITCH
                  </span>
                  <p className="text-[10px] text-gray-400 font-mono tracking-wider">
                    COLLECTIONS
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close Navigation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-gray-500 hover:text-black rounded-full hover:bg-gray-200/60 transition cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* User Status Banner */}
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                {user ? (
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm">
                      {user.fullname ? user.fullname[0].toUpperCase() : "U"}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-black leading-tight">
                        {user.fullname || "User"}
                      </p>
                      <p className="text-[11px] text-gray-500 truncate max-w-[170px]">
                        {user.email}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between w-full">
                    <div>
                      <p className="text-xs font-semibold text-black">Welcome to Snitch</p>
                      <p className="text-[11px] text-gray-400">Discover premium fashion</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleNavClick("/auth/login")}
                      className="px-3 py-1.5 bg-black text-white text-xs font-semibold rounded-lg hover:bg-gray-800 transition cursor-pointer"
                    >
                      Sign In
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile Search Input */}
              <div className="p-3 pb-1">
                <form
                  onSubmit={(e) => {
                    handleSearchSubmit(e);
                    setMobileMenuOpen(false);
                  }}
                  className="relative"
                >
                  <Search
                    size={16}
                    strokeWidth={1.8}
                    className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"
                  />
                  <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="Search styles..."
                    className="w-full bg-gray-100 text-gray-900 text-xs py-2.5 pl-9 pr-8 rounded-xl outline-none focus:ring-1 focus:ring-black"
                  />
                  {searchValue && (
                    <button
                      type="button"
                      aria-label="Clear mobile search"
                      onClick={() => handleSearchChange("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  )}
                </form>
              </div>

              {/* Primary Categories (Shop, Men, Women, Kids) */}
              <div className="p-3">
                <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 px-3 py-2">
                  Shop By Category
                </p>

                <div className="space-y-1">
                  {navItems.map((item) => {
                    const active = isActive(item);
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleNavClick(item.path)}
                        className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition cursor-pointer ${active
                            ? "bg-black text-white shadow-xs"
                            : "text-gray-800 hover:bg-gray-100/80"
                          }`}
                      >
                        <span className="tracking-wide uppercase text-xs">
                          {item.label}
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${active
                                ? "bg-white/20 text-white"
                                : "bg-gray-100 text-gray-500"
                              }`}
                          >
                            {item.badge}
                          </span>
                          <ChevronRight
                            size={16}
                            className={active ? "text-white" : "text-gray-400"}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Customer Shortcuts */}
              <div className="px-3 py-2 border-t border-gray-100">
                <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 px-3 py-2">
                  My Shopping
                </p>

                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => handleNavClick("/home/orders")}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-100 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Package size={17} className="text-gray-500" />
                      <span>My Orders & Tracking</span>
                    </div>
                    <ChevronRight size={15} className="text-gray-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavClick("/home/wishlist")}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-100 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Heart size={17} className="text-gray-500" />
                      <span>My Wishlist</span>
                    </div>
                    {wishlist.length > 0 && (
                      <span className="px-2 py-0.5 text-[10px] bg-black text-white font-bold rounded-full">
                        {wishlist.length}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavClick("/home/cart")}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-100 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <ShoppingBag size={17} className="text-gray-500" />
                      <span>Shopping Bag</span>
                    </div>
                    {cart?.length > 0 && (
                      <span className="px-2 py-0.5 text-[10px] bg-black text-white font-bold rounded-full">
                        {cart.length}
                      </span>
                    )}
                  </button>

                  {user?.role === "seller" && (
                    <button
                      type="button"
                      onClick={() => handleNavClick("/seller/dashboard")}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-emerald-800 bg-emerald-50/70 hover:bg-emerald-100/60 transition cursor-pointer mt-1"
                    >
                      <div className="flex items-center gap-3">
                        <LayoutDashboard size={17} className="text-emerald-700" />
                        <span>Seller Studio</span>
                      </div>
                      <Sparkles size={14} className="text-emerald-600" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Footer Section: Sign Out or Sign In */}
            <div className="p-4 border-t border-gray-100 bg-[#fafafa]">
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold rounded-xl transition cursor-pointer"
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNavClick("/auth/login")}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-black text-white hover:bg-gray-800 text-xs font-semibold rounded-xl transition cursor-pointer shadow-sm"
                >
                  <User size={16} />
                  <span>Sign In / Create Account</span>
                </button>
              )}

              <p className="text-[10px] text-gray-400 text-center mt-3 uppercase tracking-widest font-mono">
                Snitch Luxury Apparel
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
