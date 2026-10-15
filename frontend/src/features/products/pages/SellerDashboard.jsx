import React, { useEffect, useState } from "react";

import { useSelector } from "react-redux";
import {
  Plus,
  RefreshCw,
  ChevronRight,
  Package,
  Eye,
  FilePenLine,
  TriangleAlert,
  Search,
  SlidersHorizontal,
  ChevronDown,
  MoreVertical,
  CalendarDays,
  ChevronLeft,
  Trash2,
  ExternalLink,
} from "lucide-react";
import { useProduct } from "../hooks/useProduct.js";
import { useNavigate } from "react-router";
import SellerProductCard from "../components/SellerProductCard.jsx";

const SellerDashboard = () => {
  const { handleGetSellerProduct } = useProduct();
  const navigate = useNavigate();

  const { sellerProducts } = useSelector((store) => store.product);

  const [search, setSearch] = useState("");
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    handleGetSellerProduct();
  }, []);

  const filteredProducts = (sellerProducts || []).filter((product) =>
    (product?.title || "").toLowerCase().includes(search.toLowerCase()),
  );

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#191c1d]">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#f8f9fa]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-28 max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-between pt-3">
          <div className="flex items-center justify-between pb-2">
            <div className="flex items-center gap-6">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-black flex items-center justify-center">
                  <span className="text-white font-bold text-xs">S</span>
                </div>

                <span className="font-semibold tracking-wider text-black">
                  SNITCH
                </span>
              </div>

              <div className="h-4 w-px bg-[#c6c6cd]" />

              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#45464c]">Seller Studio</span>

                <ChevronRight size={14} className="text-[#76777d]" />

                <span className="text-black font-medium">Products</span>
              </div>
            </div>

            {/* Seller */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-sm font-medium">Studio Store</span>

                <span className="text-[11px] tracking-wider font-semibold text-[#555f70]">
                  VERIFIED SELLER
                </span>
              </div>

              <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
                <span className="text-white text-sm">S</span>
              </div>
            </div>
          </div>

          {/* NAVIGATION */}
          <nav className="flex items-center gap-8 -mb-px overflow-x-auto">
            {[
              "Products",
              "Orders",
              "Analytics",
              "Inventory",
              "Store Settings",
            ].map((item) => (
              <button
                key={item}
                className={`py-2.5 text-sm whitespace-nowrap ${
                  item === "Products"
                    ? "text-black font-medium border-b-2 border-black"
                    : "text-[#45464c] hover:text-black"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* MAIN */}
      <main className="pt-28 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 space-y-10">
          {/* PAGE HEADER */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-black" />

                <span className="text-[11px] font-semibold tracking-widest text-[#555f70] uppercase">
                  Catalog Management • Live Repository
                </span>
              </div>

              <h1 className="text-4xl font-semibold tracking-tight">
                Your Products
              </h1>

              <p className="text-sm text-[#45464c] max-w-xl">
                Manage and monitor all products listed in your store.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => handleGetSellerProduct()}
                className="group flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#f3f4f5] hover:bg-[#edeeef] transition"
              >
                <RefreshCw
                  size={18}
                  className="text-[#555f70] group-hover:rotate-180 transition-transform duration-500"
                />

                <span className="text-xs text-[#555f70]">Refresh</span>
              </button>

              <button
                onClick={() => navigate("/seller/create-product")}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-black text-white text-sm font-medium hover:bg-[#2e3132] transition shadow-sm"
              >
                <Plus size={18} />
                Add New Product
              </button>
            </div>
          </div>

          {/* METRICS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Total Products"
              value={sellerProducts.length}
              icon={<Package size={20} />}
              label="Listed products"
            />

            <MetricCard
              title="Active Listings"
              value={sellerProducts.length}
              icon={<Eye size={20} />}
              label="Live"
              live
            />

            <MetricCard
              title="Drafts"
              value="0"
              icon={<FilePenLine size={20} />}
              label="In review"
            />

            <MetricCard
              title="Out of Stock"
              value="0"
              icon={<TriangleAlert size={20} />}
              label="Optimal"
            />
          </div>

          {/* PRODUCT CONTAINER */}
          <div className="bg-white rounded-xl p-6 lg:p-8 shadow-[0_1px_3px_rgba(17,24,39,0.04),0_10px_24px_-4px_rgba(17,24,39,0.04)]">
            {/* TOOLBAR */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-semibold">All Products</h2>

                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#edeeef] text-[#555f70]">
                  {sellerProducts.length} items
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* SEARCH */}
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#76777d]"
                  />

                  <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full sm:w-64 pl-9 pr-4 py-2 bg-[#f3f4f5] rounded-lg text-sm outline-none focus:bg-white focus:ring-2 focus:ring-black/10"
                  />
                </div>

                {/* FILTER */}
                <button className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#f3f4f5] hover:bg-[#edeeef] text-sm transition">
                  <SlidersHorizontal size={18} />
                  Filter
                </button>

                {/* SORT */}
                <button className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#f3f4f5] text-sm">
                  <span className="text-[#555f70]">Sort:</span>

                  <span className="font-medium">Newest First</span>

                  <ChevronDown size={16} />
                </button>
              </div>
            </div>

            {/* PRODUCTS */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 rounded-full bg-[#f3f4f5] flex items-center justify-center mb-4">
                  <Package size={24} />
                </div>

                <h3 className="text-lg font-semibold">No products found</h3>

                <p className="text-sm text-[#555f70] mt-1">
                  Start building your catalog by adding your first product.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <SellerProductCard
                    onClick={() => navigate(`/seller/dashboard/${product._id}`)}
                    key={product._id}
                    product={product}
                    openMenu={openMenu}
                    setOpenMenu={setOpenMenu}
                    formatDate={formatDate}
                  />
                ))}
              </div>
            )}

            {/* FOOTER */}
            {filteredProducts.length > 0 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
                <span className="text-xs text-[#555f70]">
                  Showing{" "}
                  <span className="font-medium text-black">
                    {filteredProducts.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-medium text-black">
                    {sellerProducts.length}
                  </span>{" "}
                  products
                </span>

                <div className="flex items-center gap-1.5">
                  <button className="w-9 h-9 rounded-lg bg-[#edeeef] text-[#76777d] flex items-center justify-center">
                    <ChevronLeft size={18} />
                  </button>

                  <button className="w-9 h-9 rounded-lg bg-black text-white text-xs font-semibold">
                    1
                  </button>

                  <button className="w-9 h-9 rounded-lg bg-[#f3f4f5] hover:bg-[#edeeef] text-sm">
                    2
                  </button>

                  <button className="flex items-center gap-1 px-3 h-9 rounded-lg bg-[#f3f4f5] hover:bg-[#edeeef] text-xs">
                    Next
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* MERN INFO */}
          {/* <div className="bg-white rounded-xl p-5 shadow-[0_1px_3px_rgba(17,24,39,0.02)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#edeeef] flex items-center justify-center">
                <Database size={18} />
              </div>

              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#555f70]">
                  MERN Product Model
                </span>

                <p className="text-xs font-mono mt-1">
                  {
                    "{ _id, title, description, seller, price, images, createdAt }"
                  }
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-black" />

              <span className="text-[11px] font-mono text-[#555f70]">
                DB: snitch.products
              </span>
            </div>
          </div> */}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="w-full bg-[#f3f4f5] py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold tracking-widest">
              SNITCH SELLER STUDIO
            </span>

            <span className="text-[#76777d]">•</span>

            <span className="text-xs text-[#555f70]">
              © 2026 SNITCH. ALL RIGHTS RESERVED.
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#555f70]">
            <span>Seller Policy</span>
            <span>Compliance & Safety</span>
            <span>Terms of Merchant Service</span>
            <span>Partner Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

const MetricCard = ({ title, value, icon, label, live }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-[0_1px_3px_rgba(17,24,39,0.04),0_10px_24px_-4px_rgba(17,24,39,0.03)] flex flex-col justify-between space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#45464c] uppercase tracking-wider">
          {title}
        </span>

        <span className="text-[#555f70]">{icon}</span>
      </div>

      <div className="flex items-baseline justify-between">
        <span className="text-2xl font-semibold tracking-tight">{value}</span>

        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#f3f4f5] text-[#555f70]">
          {live && (
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-black mr-1 animate-pulse" />
          )}
          {label}
        </span>
      </div>
    </div>
  );
};

const ProductCard = ({ product, openMenu, setOpenMenu, formatDate }) => {
  const image = product.images?.[0]?.url;

  const currencySymbols = {
    INR: "₹",
    USD: "$",
    EUR: "€",
  };

  const symbol = currencySymbols[product.price?.currency] || "";

  return (
    <div className="group flex flex-col bg-[#f3f4f5] rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md">
      {/* IMAGE */}
      <div className="relative aspect-3/4 w-full overflow-hidden bg-[#edeeef] ">
        {image ? (
          <img
            src={image}
            alt={product.images?.[0]?.alt || product.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package size={40} className="text-[#76777d]" />
          </div>
        )}

        {/* STATUS */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/90 backdrop-blur-md shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-black" />

          <span className="text-[10px] font-semibold tracking-wider uppercase">
            Active
          </span>
        </div>

        {/* MENU */}
        <div className="absolute top-3 right-3">
          <button
            onClick={() =>
              setOpenMenu(openMenu === product._id ? null : product._id)
            }
            className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center hover:bg-white shadow-sm"
          >
            <MoreVertical size={18} />
          </button>

          {openMenu === product._id && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl py-1.5 z-30">
              <button className="w-full flex items-center gap-2.5 px-4 py-2 text-xs hover:bg-[#f3f4f5] text-left">
                <ExternalLink size={16} />
                View Details
              </button>

              <button className="w-full flex items-center gap-2.5 px-4 py-2 text-xs hover:bg-[#f3f4f5] text-left">
                <FilePenLine size={16} />
                Edit Product
              </button>

              <div className="h-px bg-[#edeeef] my-1" />

              <button className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-red-600 hover:bg-red-50 text-left">
                <Trash2 size={16} />
                Delete Product
              </button>
            </div>
          )}
        </div>

        {/* IMAGE COUNT */}
        <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-white/80 backdrop-blur-md text-[10px] font-medium">
          {product.images?.length || 0}{" "}
          {product.images?.length === 1 ? "photo" : "photos"}
        </div>
      </div>

      {/* BODY */}
      <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
        <div className="space-y-1.5">
          <h3 className="text-lg font-semibold tracking-tight truncate">
            {product.title}
          </h3>

          <p className="text-xs text-[#45464c] line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="pt-2 space-y-3">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-lg font-semibold">
              {symbol}
              {product.price?.amount?.toLocaleString("en-IN")}
            </span>

            <span className="text-[10px] text-[#555f70] font-mono tracking-wider">
              {product.price?.currency}
            </span>
          </div>

          <div className="flex items-center justify-between pt-3">
            <div className="flex items-center gap-1.5">
              <CalendarDays size={14} className="text-[#555f70]" />

              <span className="text-[10px] text-[#555f70]">
                Added {formatDate(product.createdAt)}
              </span>
            </div>

            <span className="text-[10px] text-[#76777d] font-mono">
              id: {product._id.slice(0, 7)}...
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
