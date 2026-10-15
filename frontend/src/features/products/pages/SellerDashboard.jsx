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
        prev.map((ord) => (ord._id === orderId ? { ...ord, orderStatus: newStatus } : ord))
      );
    } catch (err) {
      console.error("Failed to update status:", err);
    } finally {
      setUpdatingOrderId(null);
    }
  };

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

  const totalRevenue = sellerOrders.reduce(
    (acc, ord) => acc + (ord.price?.amount || 0),
    0,
  );

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#191c1d]">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#f8f9fa]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-28 max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-between pt-3">
          <div className="flex items-center justify-between pb-2">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-black flex items-center justify-center">
                  <span className="text-white font-bold text-xs">S</span>
                </div>
                <div>
                  <h2 className="text-sm font-semibold tracking-wide">
                    SNITCH SELLER STUDIO
                  </h2>
                  <span className="text-[10px] text-[#555f70] tracking-wider uppercase">
                    Partner Portal
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate("/home")}
                className="text-xs uppercase tracking-wider text-[#45464c] hover:text-black transition cursor-pointer font-medium"
              >
                Go to Store
              </button>

              {/* SELLER LOGOUT BUTTON */}
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition shadow-xs cursor-pointer"
                title="Log out of Seller Studio"
              >
                <LogOut size={13} />
                <span>Logout</span>
              </button>

              <div
                className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold"
                title={user?.fullname || user?.email || "Seller"}
              >
                {user?.fullname?.[0]?.toUpperCase() || "S"}
              </div>
            </div>
          </div>

          {/* NAVIGATION TABS */}
          <nav className="flex items-center gap-8 -mb-px overflow-x-auto">
            {["Products", "Orders"].map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`py-2.5 text-sm whitespace-nowrap transition cursor-pointer ${activeTab === item
                    ? "text-black font-semibold border-b-2 border-black"
                    : "text-[#45464c] hover:text-black"
                  }`}
              >
                {item}
                {item === "Orders" && sellerOrders.length > 0 && (
                  <span className="ml-2 rounded-full bg-black px-2 py-0.5 text-[10px] text-white">
                    {sellerOrders.length}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="pt-28 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 space-y-10">
          {/* ========================================================= */}
          {/* TAB 1: PRODUCTS MANAGEMENT */}
          {/* ========================================================= */}
          {activeTab === "Products" && (
            <>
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
                    Manage your catalog, click on any product to view/add variants, or monitor customer orders.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleGetSellerProduct()}
                    className="group flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#f3f4f5] hover:bg-[#edeeef] transition cursor-pointer"
                  >
                    <RefreshCw
                      size={18}
                      className="text-[#555f70] group-hover:rotate-180 transition-transform duration-500"
                    />
                    <span className="text-xs text-[#555f70]">Refresh</span>
                  </button>

                  <button
                    onClick={() => navigate("/seller/create-product")}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-black text-white text-sm font-medium hover:bg-[#2e3132] transition shadow-sm cursor-pointer"
                  >
                    <Plus size={18} />
                    Add New Product
                  </button>
                </div>
              </div>

              {/* METRICS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <MetricCard
                  title="Total Products"
                  value={sellerProducts?.length || 0}
                  icon={<Package size={20} />}
                  label="Listed products"
                />
                <MetricCard
                  title="Active Listings"
                  value={sellerProducts?.length || 0}
                  icon={<Eye size={20} />}
                  label="Live"
                  live
                />
                <MetricCard
                  title="Incoming Orders"
                  value={sellerOrders?.length || 0}
                  icon={<ShoppingBag size={20} />}
                  label="Orders Placed"
                />
              </div>

              {/* SEARCH */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#76777d]"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by title..."
                    className="w-full bg-[#f3f4f5] text-sm pl-10 pr-4 py-2.5 rounded-lg outline-none placeholder:text-[#76777d] focus:ring-1 focus:ring-black transition"
                  />
                </div>
              </div>

              {/* PRODUCT GRID */}
              {filteredProducts.length === 0 ? (
                <div className="text-center py-20 bg-[#f3f4f5] rounded-xl border border-dashed border-[#d8d9db]">
                  <Package size={44} className="mx-auto text-[#76777d] mb-3" />
                  <h3 className="text-lg font-medium">No Products Found</h3>
                  <p className="text-xs text-[#555f70] mt-1 mb-5">
                    Start listing your styles to launch your catalog.
                  </p>
                  <button
                    onClick={() => navigate("/seller/create-product")}
                    className="px-4 py-2 rounded-lg bg-black text-white text-xs font-medium cursor-pointer"
                  >
                    Add Product
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
            <div className="space-y-8 animate-fadeIn">
              {/* ORDERS HEADER */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    <span className="text-[11px] font-semibold tracking-widest text-[#555f70] uppercase">
                      Order Fulfillment • Live Shipments
                    </span>
                  </div>
                  <h1 className="text-4xl font-semibold tracking-tight">
                    Customer Orders
                  </h1>
                  <p className="text-sm text-[#45464c] max-w-xl">
                    View placed orders, print delivery details, and update tracking status for buyers.
                  </p>
                </div>

                <button
                  onClick={fetchSellerOrders}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#f3f4f5] hover:bg-[#edeeef] transition self-start md:self-auto cursor-pointer"
                >
                  <RefreshCw
                    size={16}
                    className={`text-[#555f70] ${ordersLoading ? "animate-spin" : ""}`}
                  />
                  <span className="text-xs text-[#555f70] font-medium">Refresh Orders</span>
                </button>
              </div>

              {/* ORDERS METRICS */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <MetricCard
                  title="Total Orders"
                  value={sellerOrders.length}
                  icon={<ShoppingBag size={20} />}
                  label="All Time"
                />
                <MetricCard
                  title="Pending Dispatch"
                  value={
                    sellerOrders.filter(
                      (o) => (o.orderStatus || "placed") === "placed" || o.orderStatus === "processing"
                    ).length
                  }
                  icon={<Clock size={20} />}
                  label="Needs Shipping"
                  live
                />
                <MetricCard
                  title="Total Sales Value"
                  value={`₹${totalRevenue.toLocaleString("en-IN")}`}
                  icon={<Package size={20} />}
                  label="Paid Orders"
                />
              </div>

              {/* ORDERS LIST */}
              {ordersLoading ? (
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="h-44 rounded-xl bg-gray-200/60 animate-pulse" />
                  ))}
                </div>
              ) : sellerOrders.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
                  <ShoppingBag size={48} strokeWidth={1} className="mx-auto text-gray-400 mb-3" />
                  <h3 className="text-lg font-medium">No Customer Orders Yet</h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                    When customers buy your products, their delivery address and order details will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {sellerOrders.map((order) => {
                    const address = order.shippingAddress || {};
                    const buyer = order.user || {};
                    const status = (order.orderStatus || "placed").toLowerCase();
                    const isUpdating = updatingOrderId === order._id;

                    return (
                      <article
                        key={order._id}
                        className="rounded-xl bg-white shadow-sm border border-gray-200/80 overflow-hidden"
                      >
                        {/* Top Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 bg-gray-50/70 px-6 py-4">
                          <div className="flex flex-wrap items-center gap-6 text-xs text-gray-600">
                            <div>
                              <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                                Order ID
                              </span>
                              <span className="font-mono font-medium text-black">
                                #{order.razorpay?.orderId || order._id.slice(-8)}
                              </span>
                            </div>

                            <div>
                              <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                                Order Date
                              </span>
                              <span className="font-medium text-black">
                                {formatDate(order.createdAt)}
                              </span>
                            </div>

                            <div>
                              <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                                Order Value
                              </span>
                              <span className="font-serif font-semibold text-black">
                                ₹{order.price?.amount?.toLocaleString("en-IN")}
                              </span>
                            </div>
                          </div>

                          {/* Status Badge */}
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${status === "delivered"
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                  : status === "shipped"
                                    ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                                    : "bg-amber-50 text-amber-700 border border-amber-200"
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
                              Status: {status}
                            </span>
                          </div>
                        </div>

                        {/* Order Content */}
                        <div className="grid grid-cols-1 divide-y divide-gray-100 lg:grid-cols-12 lg:divide-x lg:divide-y-0 p-6 gap-6">
                          {/* Left: Items list */}
                          <div className="lg:col-span-6 space-y-4">
                            <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                              Ordered Items ({order.orderItems?.length || 0})
                            </p>

                            <div className="space-y-3">
                              {(order.orderItems || []).map((item, i) => (
                                <div key={i} className="flex items-center gap-4">
                                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                    <img
                                      src={item.images?.[0]?.url || "https://placehold.co/400x500?text=SNITCH"}
                                      alt={item.title || "Product"}
                                      className="h-full w-full object-cover"
                                    />
                                  </div>
                                  <div className="min-w-0 flex-1 text-xs">
                                    <p className="font-semibold text-black truncate text-sm">
                                      {item.title}
                                    </p>
                                    <p className="text-gray-500 mt-0.5">
                                      Quantity: <strong className="text-black">{item.quantity}</strong>
                                    </p>
                                    <p className="font-serif font-medium mt-1">
                                      ₹{(item.price?.amount || 0).toLocaleString("en-IN")} each
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Center: Shipping Address */}
                          <div className="lg:col-span-3 space-y-2 text-xs">
                            <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                              Dispatch To (Address)
                            </p>
                            <p className="font-semibold text-black text-sm">
                              {address.fullName || buyer.fullname || "Customer"}
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                              {address.street || "Address provided at checkout"}
                            </p>
                            <p className="text-gray-600">
                              {address.city ? `${address.city}, ` : ""}
                              {address.state ? `${address.state} ` : ""}
                              {address.pincode ? `- ${address.pincode}` : ""}
                            </p>
                            {(address.phone || buyer.contact) && (
                              <p className="flex items-center gap-1.5 text-black font-medium pt-2 border-t border-gray-100">
                                <Phone size={13} className="text-gray-400" />
                                +91 {address.phone || buyer.contact}
                              </p>
                            )}
                          </div>

                          {/* Right: Actions / Update Status */}
                          <div className="lg:col-span-3 flex flex-col justify-between space-y-4">
                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-2">
                                Fulfillment Actions
                              </p>
                              <p className="text-xs text-gray-500">
                                Updating status updates the live progress bar for the customer in real time.
                              </p>
                            </div>

                            <div className="space-y-2">
                              {status === "placed" && (
                                <button
                                  type="button"
                                  disabled={isUpdating}
                                  onClick={() => handleStatusUpdate(order._id, "shipped")}
                                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-white hover:bg-gray-800 disabled:opacity-50 transition cursor-pointer"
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
                                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-white hover:bg-emerald-800 disabled:opacity-50 transition cursor-pointer"
                                >
                                  <CheckCircle2 size={15} />
                                  {isUpdating ? "Updating..." : "Mark as Delivered"}
                                </button>
                              )}

                              {status === "delivered" && (
                                <div className="rounded-lg bg-emerald-50 p-3 text-center border border-emerald-200">
                                  <p className="text-xs font-semibold text-emerald-800 flex items-center justify-center gap-1.5">
                                    <CheckCircle2 size={16} />
                                    Order Delivered
                                  </p>
                                  <p className="text-[10px] text-emerald-600 mt-0.5">
                                    Shipment completed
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
        </div>
      </main>
    </div>
  );
};

// ==================== HELPER COMPONENTS ====================

const MetricCard = ({ title, value, icon, label, live }) => {
  return (
    <div className="bg-[#f3f4f5] p-5 rounded-lg flex items-center justify-between">
      <div>
        <span className="text-xs text-[#555f70]">{title}</span>
        <h4 className="text-2xl font-semibold mt-1">{value}</h4>
      </div>

      <div className="flex flex-col items-end gap-2">
        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-black shadow-sm">
          {icon}
        </div>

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
      className="group flex flex-col bg-[#f3f4f5] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer border border-transparent hover:border-black/15"
    >
      <div className="relative aspect-3/4 w-full overflow-hidden bg-[#edeeef]">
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

        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/90 backdrop-blur-md shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-black" />
          <span className="text-[10px] font-semibold tracking-wider uppercase">
            Active
          </span>
        </div>

        {/* 3-DOTS MENU */}
        <div className="absolute top-3 right-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation(); // Card navigation ko pause rakhta hai menu open karte waqt
              setOpenMenu(openMenu === product._id ? null : product._id);
            }}
            className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center hover:bg-white shadow-sm cursor-pointer transition"
          >
            <MoreVertical size={18} />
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
                className="w-full flex items-center gap-2.5 px-4 py-2 text-xs hover:bg-[#f3f4f5] text-left font-medium cursor-pointer"
              >
                <ExternalLink size={15} />
                Manage Variants & Details
              </button>
            </div>
          )}
        </div>

        <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-white/80 backdrop-blur-md text-[10px] font-medium">
          {product.images?.length || 0}{" "}
          {product.images?.length === 1 ? "photo" : "photos"}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
        <div className="space-y-1.5">
          <h3 className="text-lg font-semibold tracking-tight truncate group-hover:underline">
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
              {(product.price?.amount || 0).toLocaleString("en-IN")}
            </span>
            <span className="text-[10px] text-[#555f70] font-mono tracking-wider">
              {product.price?.currency || "INR"}
            </span>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-200/60">
            <div className="flex items-center gap-1.5">
              <CalendarDays size={14} className="text-[#555f70]" />
              <span className="text-[10px] text-[#555f70]">
                Added {formatDate(product.createdAt)}
              </span>
            </div>

            {/* Click to manage variants indicator */}
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-black bg-white px-2.5 py-1 rounded-md shadow-xs group-hover:bg-black group-hover:text-white transition">
              <Layers size={12} />
              Variants ({product.variants?.length || 0}) ➔
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
