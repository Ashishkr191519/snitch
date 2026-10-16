import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  Plus,
  RefreshCw,
  Package,
  Eye,
  Search,
  MoreVertical,
  CalendarDays,
  ExternalLink,
  Truck,
  CheckCircle2,
  Clock,
  Phone,
  ShoppingBag,
  Layers,
  LogOut,
  Store,
} from "lucide-react";
import { useProduct } from "../hooks/useProduct.js";
import { useAuth } from "../../auth/hook/useAuth.js";
import { useNavigate } from "react-router";

const SellerDashboard = () => {
  const {
    handleGetSellerProduct,
    handleGetSellerOrders,
    handleUpdateOrderStatus,
  } = useProduct();
  const { handleLogout } = useAuth();
  const navigate = useNavigate();

  const { sellerProducts } = useSelector((store) => store.product);
  const { user } = useSelector((store) => store.auth);

  const [activeTab, setActiveTab] = useState("Products");
  const [search, setSearch] = useState("");
  const [openMenu, setOpenMenu] = useState(null);

  // Seller orders states
  const [sellerOrders, setSellerOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  useEffect(() => {
    handleGetSellerProduct();
    fetchSellerOrders();
  }, []);

  const fetchSellerOrders = async () => {
    try {
      setOrdersLoading(true);
      const orders = await handleGetSellerOrders();
      setSellerOrders(orders || []);
    } catch (err) {
      console.error("Failed to load seller orders:", err);
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "Orders") {
      fetchSellerOrders();
    }
  }, [activeTab]);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      setUpdatingOrderId(orderId);
      await handleUpdateOrderStatus(orderId, newStatus);
      setSellerOrders((prev) =>
        prev.map((ord) =>
          ord._id === orderId ? { ...ord, orderStatus: newStatus } : ord
        )
      );
    } catch (err) {
      console.error("Failed to update status:", err);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const filteredProducts = (sellerProducts || []).filter((product) =>
    (product?.title || "").toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const totalRevenue = sellerOrders.reduce(
    (acc, ord) => acc + (ord.price?.amount || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#191c1d] pb-20 sm:pb-10">
      {/* ========================================================= */}
      {/* HEADER: RESPONSIVE & MOBILE POLISHED */}
      {/* ========================================================= */}
      <header className="sticky top-0 z-40 bg-[#f8f9fa]/95 backdrop-blur-xl border-b border-gray-200 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-3 pb-2.5">
          {/* Top Row: Brand & Account actions */}
          <div className="flex items-center justify-between gap-2 pb-2.5">
            {/* Logo / Badge */}
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-black flex items-center justify-center shrink-0 shadow-xs">
                <span className="text-white font-bold text-xs tracking-wider">S</span>
              </div>
              <div>
                <h2 className="text-xs sm:text-sm font-bold tracking-wide text-black uppercase leading-tight font-serif">
                  SNITCH STUDIO
                </h2>
                <span className="text-[9px] sm:text-[10px] text-gray-500 tracking-wider uppercase font-mono">
                  Partner Portal
                </span>
              </div>
            </div>

            {/* Right Actions: Store link + Logout + Avatar */}
            <div className="flex items-center gap-1.5 sm:gap-3">
              <button
                type="button"
                onClick={() => navigate("/home")}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-700 hover:text-black hover:bg-gray-100 transition cursor-pointer"
                title="Go to customer storefront"
              >
                <Store size={14} />
                <span className="hidden sm:inline">Store</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition shadow-xs cursor-pointer"
                title="Log out"
              >
                <LogOut size={13} />
                <span className="hidden sm:inline">Logout</span>
              </button>

              <div
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold shrink-0"
                title={user?.fullname || user?.email || "Seller"}
              >
                {user?.fullname?.[0]?.toUpperCase() || "S"}
              </div>
            </div>
          </div>

          {/* Bottom Row: Tab Navigation */}
          <nav className="flex items-center gap-2 pt-1 border-t border-gray-100 overflow-x-auto no-scrollbar">
            {["Products", "Orders"].map((item) => {
              const active = activeTab === item;
              return (
                <button
                  key={item}
                  onClick={() => setActiveTab(item)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${active
                      ? "bg-black text-white shadow-xs"
                      : "text-gray-600 hover:bg-gray-100 hover:text-black"
                    }`}
                >
                  <span>{item}</span>
                  {item === "Orders" && sellerOrders.length > 0 && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${active ? "bg-white text-black" : "bg-black text-white"
                        }`}
                    >
                      {sellerOrders.length}
                    </span>
                  )}
                  {item === "Products" && (sellerProducts?.length || 0) > 0 && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${active ? "bg-white/20 text-white" : "bg-gray-200 text-gray-700"
                        }`}
                    >
                      {sellerProducts.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* ========================================================= */}
      {/* MAIN CONTENT AREA */}
      {/* ========================================================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* ========================================================= */}
        {/* TAB 1: PRODUCTS MANAGEMENT */}
        {/* ========================================================= */}
        {activeTab === "Products" && (
          <>
            {/* Top Bar: Title + Actions */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  <span className="text-[10px] sm:text-[11px] font-semibold tracking-widest text-[#555f70] uppercase">
                    Live Catalog • Snitch Inventory
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-black mt-1">
                  Product Catalog
                </h1>
                <p className="text-xs sm:text-sm text-[#45464c] mt-0.5">
                  Tap any product to manage variants, stock levels, or images.
                </p>
              </div>

              {/* Action buttons (Desktop & Mobile) */}
              <div className="flex items-center gap-2 self-start sm:self-auto w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => handleGetSellerProduct()}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 transition cursor-pointer shadow-xs text-xs font-medium text-gray-700"
                >
                  <RefreshCw size={14} className="text-gray-500" />
                  <span>Refresh</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/seller/create-product")}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-black text-white text-xs font-semibold hover:bg-gray-800 transition shadow-xs cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Add Product</span>
                </button>
              </div>
            </div>

            {/* METRICS (2-col on mobile for high density, 3-col on desktop) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <MetricCard
                title="Total Products"
                value={sellerProducts?.length || 0}
                icon={<Package size={18} />}
                label="In Catalog"
              />
              <MetricCard
                title="Live Active"
                value={sellerProducts?.length || 0}
                icon={<Eye size={18} />}
                label="Online"
                live
              />
              <div className="col-span-2 sm:col-span-1">
                <MetricCard
                  title="Store Orders"
                  value={sellerOrders?.length || 0}
                  icon={<ShoppingBag size={18} />}
                  label="Placed"
                />
              </div>
            </div>

            {/* SEARCH BAR */}
            <div className="relative w-full max-w-md">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search styles by name..."
                className="w-full bg-white border border-gray-200 text-xs sm:text-sm pl-9 pr-4 py-2.5 rounded-xl outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-black/10 focus:border-black transition shadow-xs"
              />
            </div>

            {/* PRODUCT GRID */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 px-4 bg-white rounded-2xl border border-dashed border-gray-200">
                <Package size={40} className="mx-auto text-gray-400 mb-2.5" />
                <h3 className="text-base font-semibold text-black">No Products Found</h3>
                <p className="text-xs text-gray-500 mt-1 mb-4 max-w-xs mx-auto">
                  Start listing your apparel styles with sizes to launch your live store.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/seller/create-product")}
                  className="px-4 py-2 rounded-xl bg-black text-white text-xs font-semibold cursor-pointer shadow-xs hover:bg-gray-800 transition"
                >
                  Create First Product
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    openMenu={openMenu}
                    setOpenMenu={setOpenMenu}
                    formatDate={formatDate}
                    navigate={navigate}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* ========================================================= */}
        {/* TAB 2: ORDERS FULFILLMENT & MANAGEMENT */}
        {/* ========================================================= */}
        {activeTab === "Orders" && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            {/* Orders Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  <span className="text-[10px] sm:text-[11px] font-semibold tracking-widest text-gray-500 uppercase">
                    Order Fulfillment • Live Shipments
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-black mt-1">
                  Customer Orders
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                  Ship items, contact customers, and advance dispatch tracking.
                </p>
              </div>

              <button
                type="button"
                onClick={fetchSellerOrders}
                className="flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 transition self-start sm:self-auto cursor-pointer shadow-xs text-xs font-medium text-gray-700"
              >
                <RefreshCw
                  size={14}
                  className={`text-gray-500 ${ordersLoading ? "animate-spin" : ""}`}
                />
                <span>Refresh Orders</span>
              </button>
            </div>

            {/* ORDERS METRICS */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <MetricCard
                title="Total Orders"
                value={sellerOrders.length}
                icon={<ShoppingBag size={18} />}
                label="All Time"
              />
              <MetricCard
                title="To Ship"
                value={
                  sellerOrders.filter(
                    (o) =>
                      (o.orderStatus || "placed") === "placed" ||
                      o.orderStatus === "processing"
                  ).length
                }
                icon={<Clock size={18} />}
                label="Pending"
                live
              />
              <div className="col-span-2 sm:col-span-1">
                <MetricCard
                  title="Total Revenue"
                  value={`₹${totalRevenue.toLocaleString("en-IN")}`}
                  icon={<Package size={18} />}
                  label="Sales Value"
                />
              </div>
            </div>

            {/* ORDERS LIST */}
            {ordersLoading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="h-40 rounded-2xl bg-gray-200/60 animate-pulse" />
                ))}
              </div>
            ) : sellerOrders.length === 0 ? (
              <div className="text-center py-16 px-4 bg-white rounded-2xl border border-gray-200">
                <ShoppingBag size={42} strokeWidth={1.5} className="mx-auto text-gray-400 mb-2.5" />
                <h3 className="text-base font-semibold text-black">No Customer Orders Yet</h3>
                <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
                  When buyers purchase your styles from Snitch, full delivery & tracking cards will show up here.
                </p>
              </div>
            ) : (
              <div className="space-y-4 sm:space-y-6">
                {sellerOrders.map((order) => {
                  const address = order.shippingAddress || {};
                  const buyer = order.user || {};
                  const status = (order.orderStatus || "placed").toLowerCase();
                  const isUpdating = updatingOrderId === order._id;
                  const customerPhone = address.phone || buyer.contact;

                  return (
                    <article
                      key={order._id}
                      className="rounded-2xl bg-white shadow-xs border border-gray-200 overflow-hidden"
                    >
                      {/* Top Summary Bar */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 bg-gray-50/70 p-4 sm:px-6">
                        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-gray-600">
                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-mono">
                              Order ID
                            </span>
                            <span className="font-mono font-bold text-black text-xs">
                              #{order.razorpay?.orderId?.slice(-8) || order._id.slice(-8)}
                            </span>
                          </div>

                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-mono">
                              Date
                            </span>
                            <span className="font-medium text-black">
                              {formatDate(order.createdAt)}
                            </span>
                          </div>

                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-mono">
                              Amount
                            </span>
                            <span className="font-semibold text-black">
                              ₹{(order.price?.amount || 0).toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <div className="self-start sm:self-auto">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${status === "delivered"
                                ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                                : status === "shipped"
                                  ? "bg-indigo-100 text-indigo-800 border border-indigo-300"
                                  : "bg-amber-100 text-amber-800 border border-amber-300"
                              }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${status === "delivered"
                                  ? "bg-emerald-600"
                                  : status === "shipped"
                                    ? "bg-indigo-600"
                                    : "bg-amber-600 animate-pulse"
                                }`}
                            />
                            {status}
                          </span>
                        </div>
                      </div>

                      {/* Order Body */}
                      <div className="grid grid-cols-1 divide-y divide-gray-100 lg:grid-cols-12 lg:divide-x lg:divide-y-0 p-4 sm:p-6 gap-4 sm:gap-6">
                        {/* 1. Ordered Items */}
                        <div className="lg:col-span-5 space-y-3 pb-3 lg:pb-0">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                            Items ({order.orderItems?.length || 0})
                          </p>

                          <div className="space-y-3">
                            {(order.orderItems || []).map((item, i) => (
                              <div key={i} className="flex items-center gap-3">
                                <div className="h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-gray-100 border border-gray-200">
                                  <img
                                    src={
                                      item.images?.[0]?.url ||
                                      "https://placehold.co/400x500?text=SNITCH"
                                    }
                                    alt={item.title || "Product"}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0 flex-1 text-xs">
                                  <p className="font-semibold text-black truncate text-xs sm:text-sm">
                                    {item.title}
                                  </p>
                                  <p className="text-gray-500 mt-0.5">
                                    Qty: <strong className="text-black">{item.quantity}</strong>
                                  </p>
                                  <p className="font-semibold text-black mt-0.5">
                                    ₹{(item.price?.amount || 0).toLocaleString("en-IN")}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 2. Shipping Address & Contact */}
                        <div className="lg:col-span-4 space-y-2 py-3 lg:py-0 text-xs">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                            Deliver To
                          </p>
                          <p className="font-bold text-black text-sm">
                            {address.fullName || buyer.fullname || "Customer"}
                          </p>
                          <p className="text-gray-600 leading-relaxed text-xs">
                            {address.street || "Address provided at checkout"}
                          </p>
                          <p className="text-gray-600 text-xs">
                            {address.city ? `${address.city}, ` : ""}
                            {address.state ? `${address.state} ` : ""}
                            {address.pincode ? `- ${address.pincode}` : ""}
                          </p>

                          {/* Direct Click-to-Call Link on Mobile */}
                          {customerPhone && (
                            <a
                              href={`tel:+91${customerPhone}`}
                              className="inline-flex items-center gap-1.5 mt-2 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-black font-semibold text-xs transition no-underline"
                            >
                              <Phone size={13} className="text-emerald-700" />
                              <span>Call Customer: +91 {customerPhone}</span>
                            </a>
                          )}
                        </div>

                        {/* 3. Action Buttons */}
                        <div className="lg:col-span-3 flex flex-col justify-between pt-3 lg:pt-0 space-y-3">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                              Status Action
                            </p>
                            <p className="text-[11px] text-gray-500">
                              Changes update buyer's live tracker immediately.
                            </p>
                          </div>

                          <div className="space-y-2 pt-2">
                            {status === "placed" && (
                              <button
                                type="button"
                                disabled={isUpdating}
                                onClick={() => handleStatusUpdate(order._id, "shipped")}
                                className="w-full flex items-center justify-center gap-2 rounded-xl bg-black px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-gray-800 disabled:opacity-50 transition cursor-pointer shadow-xs active:scale-98"
                              >
                                <Truck size={15} />
                                {isUpdating ? "Updating..." : "Mark as Shipped"}
                              </button>
                            )}

                            {status === "shipped" && (
                              <button
                                type="button"
                                disabled={isUpdating}
                                onClick={() => handleStatusUpdate(order._id, "delivered")}
                                className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-800 disabled:opacity-50 transition cursor-pointer shadow-xs active:scale-98"
                              >
                                <CheckCircle2 size={15} />
                                {isUpdating ? "Updating..." : "Mark as Delivered"}
                              </button>
                            )}

                            {status === "delivered" && (
                              <div className="rounded-xl bg-emerald-50 p-3 text-center border border-emerald-200">
                                <p className="text-xs font-bold text-emerald-800 flex items-center justify-center gap-1.5">
                                  <CheckCircle2 size={15} />
                                  Order Fulfilled
                                </p>
                                <p className="text-[10px] text-emerald-600 mt-0.5">
                                  Package delivered to customer
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* ========================================================= */}
      {/* MOBILE FLOATING ACTION BUTTON (FAB) FOR QUICK CREATE */}
      {/* ========================================================= */}
      {activeTab === "Products" && (
        <div className="fixed bottom-5 right-5 sm:hidden z-30">
          <button
            type="button"
            onClick={() => navigate("/seller/create-product")}
            className="flex items-center gap-2 px-4 py-3 bg-black text-white rounded-full shadow-2xl hover:bg-gray-800 active:scale-95 transition cursor-pointer"
          >
            <Plus size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">New Style</span>
          </button>
        </div>
      )}
    </div>
  );
};

// ==================== HELPER COMPONENTS ====================

const MetricCard = ({ title, value, icon, label, live }) => {
  return (
    <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-gray-200 flex items-center justify-between shadow-xs">
      <div>
        <span className="text-[11px] sm:text-xs text-gray-500 font-medium block truncate">
          {title}
        </span>
        <h4 className="text-lg sm:text-2xl font-bold text-black mt-0.5 truncate">
          {value}
        </h4>
      </div>

      <div className="flex flex-col items-end gap-1.5 shrink-0">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gray-100 flex items-center justify-center text-black">
          {icon}
        </div>

        <span className="text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
          {live && (
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-600 mr-1 animate-pulse" />
          )}
          {label}
        </span>
      </div>
    </div>
  );
};

const ProductCard = ({ product, openMenu, setOpenMenu, formatDate, navigate }) => {
  const image = product.images?.[0]?.url;

  const currencySymbols = {
    INR: "₹",
    USD: "$",
    EUR: "€",
  };

  const symbol = currencySymbols[product.price?.currency] || "₹";

  const handleCardClick = () => {
    navigate(`/seller/dashboard/${product._id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group flex flex-col bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer border border-gray-200 hover:border-black/20 shadow-xs"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100">
        {image ? (
          <img
            src={image}
            alt={product.images?.[0]?.alt || product.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package size={36} className="text-gray-400" />
          </div>
        )}

        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-md shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
          <span className="text-[9px] font-bold tracking-wider uppercase text-black">
            Active
          </span>
        </div>

        {/* 3-DOTS MENU */}
        <div className="absolute top-2.5 right-2.5">
          <button
            type="button"
            aria-label="Options"
            onClick={(e) => {
              e.stopPropagation();
              setOpenMenu(openMenu === product._id ? null : product._id);
            }}
            className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center hover:bg-white shadow-xs cursor-pointer transition"
          >
            <MoreVertical size={16} />
          </button>

          {openMenu === product._id && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl py-1.5 z-30 border border-gray-100"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/seller/dashboard/${product._id}`);
                }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs hover:bg-gray-100 text-left font-medium cursor-pointer"
              >
                <ExternalLink size={14} />
                Manage Variants & Details
              </button>
            </div>
          )}
        </div>

        <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-medium text-white">
          {product.images?.length || 0} {product.images?.length === 1 ? "photo" : "photos"}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1 justify-between space-y-3">
        <div className="space-y-1">
          <h3 className="text-sm sm:text-base font-bold tracking-tight text-black truncate group-hover:underline">
            {product.title}
          </h3>
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="pt-2 space-y-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-base sm:text-lg font-bold text-black">
              {symbol}
              {(product.price?.amount || 0).toLocaleString("en-IN")}
            </span>
            <span className="text-[10px] text-gray-500 font-mono tracking-wider">
              {product.price?.currency || "INR"}
            </span>
          </div>

          <div className="flex items-center justify-between pt-2.5 border-t border-gray-100">
            <div className="flex items-center gap-1 text-gray-400">
              <CalendarDays size={12} />
              <span className="text-[10px]">
                {formatDate(product.createdAt)}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-black bg-gray-100 px-2 py-1 rounded-md group-hover:bg-black group-hover:text-white transition">
              <Layers size={11} />
              {product.variants?.length || 0} Sizes ➔
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
