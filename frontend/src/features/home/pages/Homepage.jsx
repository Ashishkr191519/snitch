import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useAllProduct } from "../hook/useAllProduct";

import {
  Search,
  Heart,
  ShoppingBag,
  User,
  ArrowRight,
  CheckCircle,
  Truck,
  Package,
  SlidersHorizontal,
  Image as ImageIcon,
  ArrowUpRight,
  Rocket,
  RefreshCw,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import {useNavigate} from 'react-router'

const Homepage = () => {
  const { getAllBuyerProducts } = useAllProduct();

  const allProducts = useSelector((state) => state.allProducts.products);

  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
   const navigate = useNavigate();

  useEffect(() => {
    getAllBuyerProducts();
  }, []);

  /* ================= TOAST ================= */

  const showToast = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2800);
  };

  /* ================= WISHLIST ================= */

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showToast("Removed from wishlist");

        return prev.filter((id) => id !== productId);
      }

      showToast("Saved to your wishlist");

      return [...prev, productId];
    });
  };

  /* ================= QUICK ADD ================= */

  const quickAdd = (product, size) => {
    showToast(`Added ${product.title} (Size ${size}) to Bag`);
  };

  /* ================= CATEGORIES ================= */

  const categories = [
    {
      label: "All Pieces",
      value: "all",
    },
    {
      label: "New Arrivals",
      value: "new",
    },
    {
      label: "Shirts",
      value: "shirts",
    },
    {
      label: "T-Shirts",
      value: "tshirts",
    },
    {
      label: "Trousers",
      value: "trousers",
    },
    {
      label: "Jeans",
      value: "jeans",
    },
    {
      label: "Jackets",
      value: "jackets",
    },
    {
      label: "Accessories",
      value: "accessories",
    },
  ];

  /* ================= FILTER PRODUCTS ================= */

  const filteredProducts =
    activeCategory === "all"
      ? allProducts
      : allProducts.filter(
          (product) =>
            product.category?.toLowerCase() === activeCategory.toLowerCase(),
        );

  return (
    <div className="w-full min-h-screen bg-[#f8f9fa] text-[#191c1d] antialiased">
      {/* ===================================================== */}
      {/* NAVBAR */}
      {/* ===================================================== */}

      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Announcement */}

        <div className="w-full bg-black text-white py-1 px-4 flex items-center justify-center">
          <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-center">
            Complimentary Express Shipping on Orders Over ₹1,999 • Discover the
            New Collection
          </p>
        </div>

        {/* Main Navbar */}

        <div className="w-full bg-[#f8f9fa]/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-5 lg:px-6">
            <div className="h-16 flex items-center justify-between gap-4">
              {/* Logo */}

              <div className="flex items-center">
                <div className="text-2xl font-bold tracking-tight">SNITCH</div>
              </div>

              {/* Desktop Navigation */}

              <nav className="hidden md:flex items-center gap-7 lg:gap-9">
                {["Shop", "New Arrivals", "Men", "Women", "Collections"].map(
                  (item) => (
                    <a
                      key={item}
                      href="#catalog"
                      className="text-sm text-gray-600 hover:text-black transition-colors"
                    >
                      {item}
                    </a>
                  ),
                )}
              </nav>

              {/* Actions */}

              <div className="flex items-center gap-1">
                {/* Search */}

                <button
                  type="button"
                  aria-label="Search"
                  className="p-2 hover:text-gray-500 transition"
                >
                  <Search size={19} strokeWidth={1.8} />
                </button>

                {/* Wishlist */}

                <button
                  type="button"
                  aria-label="Wishlist"
                  className="p-2 relative hover:text-gray-500 transition"
                >
                  <Heart size={19} strokeWidth={1.8} />

                  {wishlist.length > 0 && (
                    <span className="absolute top-0 right-0 w-4 h-4 bg-black text-white text-[9px] rounded-full flex items-center justify-center">
                      {wishlist.length}
                    </span>
                  )}
                </button>

                {/* Bag */}

                <button
                  type="button"
                  aria-label="Shopping bag"
                  className="p-2 relative hover:text-gray-500 transition"
                >
                  <ShoppingBag size={19} strokeWidth={1.8} />

                  <span className="absolute top-0 right-0 w-4 h-4 bg-black text-white text-[9px] rounded-full flex items-center justify-center">
                    0
                  </span>
                </button>

                {/* Profile */}

                <button
                  type="button"
                  aria-label="Profile"
                  className="hidden sm:flex ml-1 w-8 h-8 rounded-full bg-black text-white items-center justify-center"
                >
                  <User size={16} strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ===================================================== */}
      {/* MAIN */}
      {/* ===================================================== */}

      <main className="w-full pt-[88px]">
        {/* =================================================== */}
        {/* HERO */}
        {/* =================================================== */}

        <section className="w-full bg-[#f3f4f5]">
          <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 py-4 sm:py-6 lg:py-8">
            <div className="relative w-full overflow-hidden rounded-xl bg-black text-white min-h-[500px] lg:min-h-[590px]">
              {/* Hero Image */}

              <div className="absolute inset-0">
                <img
                  src="/screen 5.png"
                  alt="SNITCH fashion collection"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />

                {/* Left Gradient */}

                <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-transparent lg:w-[65%]" />

                {/* Bottom Gradient */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>

              {/* Hero Content */}

              <div className="relative z-10 p-6 sm:p-9 lg:p-14 xl:p-16 min-h-[500px] lg:min-h-[590px] flex flex-col justify-between">
                {/* Badges */}

                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex px-3 py-1 rounded bg-white/20 backdrop-blur-md text-[9px] uppercase tracking-widest">
                    New Collection
                  </span>

                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 backdrop-blur-md text-[9px] uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Live Collection
                  </span>
                </div>

                {/* Hero Main */}

                <div className="max-w-xl space-y-5 my-auto py-8">
                  <h1 className="text-[38px] sm:text-[52px] lg:text-[64px] xl:text-[70px] leading-[0.95] tracking-tight font-extrabold uppercase">
                    Wear Your
                    <br />
                    Statement.
                  </h1>

                  <p className="text-sm sm:text-base leading-relaxed text-gray-200 max-w-lg">
                    Discover contemporary silhouettes, elevated essentials, and
                    premium everyday pieces crafted for modern distinction.
                  </p>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href="#catalog"
                      className="px-7 py-3 rounded-lg bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-all flex items-center gap-2"
                    >
                      Shop Now
                      <ArrowRight size={17} strokeWidth={2} />
                    </a>

                    <a
                      href="#lookbook"
                      className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-sm font-semibold transition"
                    >
                      Explore Collection
                    </a>
                  </div>
                </div>

                {/* Hero Bottom */}

                <div className="pt-4 flex flex-wrap items-center gap-5 border-t border-white/15 text-gray-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={17} strokeWidth={1.8} />

                    <span className="text-[9px] uppercase tracking-widest">
                      Premium Quality
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Truck size={17} strokeWidth={1.8} />

                    <span className="text-[9px] uppercase tracking-widest">
                      Fast Dispatch
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================== */}
        {/* MARQUEE */}
        {/* =================================================== */}

        <div className="w-full bg-black text-white py-3 overflow-hidden">
          <div className="flex whitespace-nowrap gap-10 text-[9px] uppercase tracking-[0.2em]">
            <span>• PREMIUM FASHION</span>
            <span>• MODERN SILHOUETTES</span>
            <span>• ELEVATED ESSENTIALS</span>
            <span>• CONTEMPORARY DESIGN</span>
            <span>• QUALITY CRAFTSMANSHIP</span>
            <span>• PREMIUM FASHION</span>
            <span>• MODERN SILHOUETTES</span>
          </div>
        </div>

        {/* =================================================== */}
        {/* PRODUCT CATALOG */}
        {/* =================================================== */}

        <section
          id="catalog"
          className="w-full max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 py-12 sm:py-14 lg:py-16"
        >
          {/* Heading */}

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-7">
            <div>
              <span className="text-[10px] uppercase tracking-[0.15em] text-gray-500 font-semibold">
                Curated Selection
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight font-bold mt-2">
                Shop The Latest
              </h2>

              <p className="text-sm text-gray-500 max-w-md mt-2">
                Explore the latest styles curated for your everyday statement.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500 bg-[#edeeef] px-3 py-2 rounded-lg w-fit">
              <span className="w-2 h-2 rounded-full bg-black" />
              Showing
              <strong className="text-black">{filteredProducts.length}</strong>
              Styles
            </div>
          </div>

          {/* Categories */}

          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
            {categories.map((category) => {
              const active = activeCategory === category.value;

              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => setActiveCategory(category.value)}
                  className={`px-4 py-2 rounded-full text-xs whitespace-nowrap transition-all ${
                    active
                      ? "bg-black text-white shadow-sm"
                      : "bg-[#f3f4f5] text-gray-600 hover:bg-[#edeeef]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Filters */}

          <div className="flex items-center justify-between py-3 mb-7 bg-white rounded-xl px-3 sm:px-4 shadow-sm">
            <button
              type="button"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#edeeef] text-sm"
            >
              <SlidersHorizontal size={16} strokeWidth={1.8} />
              Filters
            </button>

            <div className="relative">
              <select className="appearance-none bg-[#edeeef] text-sm py-2 pl-3 pr-8 rounded-lg outline-none cursor-pointer">
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>

              <ChevronDown
                size={14}
                strokeWidth={1.8}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
            </div>
          </div>

          {/* ================================================= */}
          {/* PRODUCTS */}
          {/* ================================================= */}

          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center">
              <Package
                size={48}
                strokeWidth={1.2}
                className="mx-auto text-gray-300"
              />

              <h3 className="text-xl font-semibold mt-4">No Products Found</h3>

              <p className="text-sm text-gray-500 mt-2">
                There are currently no products available.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 sm:gap-x-4 lg:gap-x-5 gap-y-8 sm:gap-y-9">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  isWishlisted={wishlist.includes(product._id)}
                  onWishlist={toggleWishlist}
                  onQuickAdd={quickAdd}
                  onProductClick={() => navigate(`/home/${product._id}`)}
                />
              ))}
            </div>
          )}
        </section>

        {/* =================================================== */}
        {/* FEATURED COLLECTION */}
        {/* =================================================== */}

        <section
          id="lookbook"
          className="w-full bg-[#f3f4f5] my-4 py-14 sm:py-16"
        >
          <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
              {/* Image */}

              <div className="lg:col-span-7 relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-[16/10]">
                <img
                  src="https://lh3.googleusercontent.com/aida/AEtjO1URb7-3B9S1Js2k0Hzm4N8QQJFmHPL3xdZAmD7wut1jRw2WT-WN-006SYSRmk_oqstlFbm2GIN50TDMlSTF5DCJ3Y2IaejPQ2L4c1D0N9-dX-foHcyXkMDpIdqtD-01Fd12jm_uzYQyNmBLwWj_Sw7IwDgYtj8W-mnZJvtMi9fVZcUu2leVQHzBMTqvufgvuP2b9ytpkrLvK1WW8r0TOpol-oStATVljQxnLgJbO-zGFKBNZQxcbVONAm0"
                  alt="SNITCH collection"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute bottom-4 left-4 px-4 py-2 rounded-lg bg-white/85 backdrop-blur-md">
                  <span className="text-[9px] uppercase tracking-widest font-bold">
                    SNITCH • COLLECTION
                  </span>
                </div>
              </div>

              {/* Content */}

              <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-px bg-black" />

                  <span className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold">
                    The Everyday Edit
                  </span>
                </div>

                <h2 className="text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-none">
                  Elevated Essentials For Everyday Confidence
                </h2>

                <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
                  Contemporary pieces designed to transition seamlessly from
                  everyday moments to nights out.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-lg font-bold">Premium</span>

                    <p className="text-xs text-gray-500 mt-1">
                      Carefully selected materials and construction.
                    </p>
                  </div>

                  <div>
                    <span className="text-lg font-bold">Modern</span>

                    <p className="text-xs text-gray-500 mt-1">
                      Designed around contemporary silhouettes.
                    </p>
                  </div>
                </div>

                <div>
                  <a
                    href="#catalog"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-black text-white text-sm font-semibold hover:bg-gray-800 transition"
                  >
                    Explore Collection
                    <ArrowUpRight size={17} strokeWidth={1.9} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================== */}
        {/* TRUST SECTION */}
        {/* =================================================== */}

        <section className="w-full bg-[#f3f4f5] py-14 sm:py-16">
          <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {/* Premium */}

              <div className="p-5 rounded-xl bg-white shadow-sm hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 rounded-lg bg-[#edeeef] flex items-center justify-center">
                  <CheckCircle size={20} strokeWidth={1.8} />
                </div>

                <h4 className="text-sm uppercase font-bold mt-4">
                  Premium Quality
                </h4>

                <p className="text-xs text-gray-500 leading-relaxed mt-2">
                  Carefully selected materials and quality construction.
                </p>
              </div>

              {/* Shipping */}

              <div className="p-5 rounded-xl bg-white shadow-sm hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 rounded-lg bg-[#edeeef] flex items-center justify-center">
                  <Rocket size={20} strokeWidth={1.8} />
                </div>

                <h4 className="text-sm uppercase font-bold mt-4">
                  Fast Shipping
                </h4>

                <p className="text-xs text-gray-500 leading-relaxed mt-2">
                  Fast and reliable delivery across India.
                </p>
              </div>

              {/* Returns */}

              <div className="p-5 rounded-xl bg-white shadow-sm hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 rounded-lg bg-[#edeeef] flex items-center justify-center">
                  <RefreshCw size={20} strokeWidth={1.8} />
                </div>

                <h4 className="text-sm uppercase font-bold mt-4">
                  Easy Returns
                </h4>

                <p className="text-xs text-gray-500 leading-relaxed mt-2">
                  Simple and hassle-free return experience.
                </p>
              </div>

              {/* Security */}

              <div className="p-5 rounded-xl bg-white shadow-sm hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 rounded-lg bg-[#edeeef] flex items-center justify-center">
                  <ShieldCheck size={20} strokeWidth={1.8} />
                </div>

                <h4 className="text-sm uppercase font-bold mt-4">
                  Secure Checkout
                </h4>

                <p className="text-xs text-gray-500 leading-relaxed mt-2">
                  Secure payments with trusted payment methods.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ===================================================== */}
      {/* TOAST */}
      {/* ===================================================== */}

      {toast && (
        <div className="fixed bottom-6 right-5 z-[100] max-w-sm w-[calc(100%-2.5rem)]">
          <div className="bg-black text-white p-4 rounded-xl shadow-2xl flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <CheckCircle size={17} strokeWidth={1.8} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[9px] uppercase tracking-wider text-gray-400">
                Bag Updated
              </p>

              <p className="text-sm font-medium truncate">{toast}</p>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================== */}
      {/* FOOTER */}
      {/* ===================================================== */}

      <footer className="w-full bg-[#f3f4f5] mt-12 pt-14 pb-8">
        <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12">
            {/* Brand */}

            <div className="lg:col-span-2">
              <div className="text-2xl font-bold">SNITCH</div>

              <p className="text-sm text-gray-500 max-w-sm mt-4 leading-relaxed">
                Wear Your Statement. Curated fashion, contemporary silhouettes,
                and elevated essentials designed for modern living.
              </p>
            </div>

            {/* Shop */}

            <FooterColumn
              title="Shop"
              links={[
                "New Arrivals",
                "Men",
                "Women",
                "Collections",
                "Atelier Editions",
              ]}
            />

            {/* Customer Care */}

            <FooterColumn
              title="Customer Care"
              links={[
                "Contact Us",
                "Shipping & Delivery",
                "Returns & Exchanges",
                "Order Tracking",
                "FAQs",
              ]}
            />

            {/* Company */}

            <FooterColumn
              title="Company"
              links={[
                "About Us",
                "Careers",
                "Sustainability",
                "Privacy Policy",
                "Terms of Service",
              ]}
            />
          </div>

          {/* Copyright */}

          <div className="pt-6 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs text-gray-500">India (INR ₹)</div>

            <p className="text-xs text-gray-500 text-center">
              © 2026 SNITCH Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

/* ========================================================= */
/* PRODUCT CARD */
/* ========================================================= */

<ProductCard />;

/* ========================================================= */
/* FOOTER COLUMN */
/* ========================================================= */

const FooterColumn = ({ title, links }) => {
  return (
    <div>
      <h3 className="text-[10px] uppercase tracking-wider font-semibold">
        {title}
      </h3>

      <ul className="space-y-2 mt-4">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-xs text-gray-500 hover:text-black transition-colors"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Homepage;
