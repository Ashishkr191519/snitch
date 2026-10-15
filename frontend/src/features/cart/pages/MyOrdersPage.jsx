import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
    ArrowLeft,
    Package,
    Clock,
    Truck,
    CheckCircle2,
    MapPin,
    Phone,
    ShoppingBag,
    RefreshCw,
    ChevronRight,
} from "lucide-react";
import { useCart } from "../hook/useCart";

const STATUS_STEPS = [
    { key: "placed", label: "Order Placed", icon: Clock },
    { key: "processing", label: "Processing", icon: Package },
    { key: "shipped", label: "Shipped", icon: Truck },
    { key: "delivered", label: "Delivered", icon: CheckCircle2 },
];

const MyOrdersPage = () => {
    const { handleGetMyOrders } = useCart();
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const data = await handleGetMyOrders();
            setOrders(data || []);
        } catch (err) {
            console.error("Failed to load orders:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const formatDate = (dateString) => {
        if (!dateString) return "Recent";
        return new Date(dateString).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const getStepIndex = (status) => {
        const s = (status || "placed").toLowerCase();
        const idx = STATUS_STEPS.findIndex((step) => step.key === s);
        return idx === -1 ? 0 : idx;
    };

    return (
        <div className="min-h-screen bg-[#f9f9f9] text-[#1a1c1c]">
            {/* Header */}
            <header className="sticky top-0 z-40 border-b border-black/5 bg-[#f9f9f9]/90 backdrop-blur-xl">
                <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-4 md:px-6">
                    <div className="flex items-center gap-4">
                        <Link
                            to="/home"
                            className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-gray-500 hover:text-black transition"
                        >
                            <ArrowLeft size={16} />
                            Back to Store
                        </Link>
                    </div>
                    <Link to="/home" className="font-serif text-xl uppercase tracking-[0.2em]">
                        SNITCH
                    </Link>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={fetchOrders}
                            title="Refresh Orders"
                            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-black transition"
                        >
                            <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Container */}
            <main className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
                <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                            Account Management
                        </span>
                        <h1 className="mt-1 font-serif text-3xl uppercase tracking-tight md:text-4xl">
                            My Orders & Tracking
                        </h1>
                    </div>
                    <p className="text-xs text-gray-500">
                        {orders.length} {orders.length === 1 ? "Order Placed" : "Orders Placed"}
                    </p>
                </div>

                {/* Loading Skeleton */}
                {loading ? (
                    <div className="space-y-6">
                        {[1, 2].map((n) => (
                            <div
                                key={n}
                                className="h-64 w-full animate-pulse rounded-xl bg-gray-200/70"
                            />
                        ))}
                    </div>
                ) : orders.length === 0 ? (
                    /* Empty Orders View */
                    <div className="rounded-xl bg-white px-6 py-20 text-center shadow-sm">
                        <Package size={52} strokeWidth={1} className="mx-auto mb-4 text-gray-400" />
                        <h2 className="font-serif text-2xl uppercase tracking-wide">
                            No Orders Found
                        </h2>
                        <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
                            You haven't placed any orders yet. Discover our latest collection and start shopping.
                        </p>
                        <Link
                            to="/home"
                            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-black px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-gray-800 transition"
                        >
                            Start Shopping
                            <ChevronRight size={15} />
                        </Link>
                    </div>
                ) : (
                    /* Orders List */
                    <div className="space-y-8">
                        {orders.map((order) => {
                            const currentStep = getStepIndex(order.orderStatus);
                            const address = order.shippingAddress || {};

                            return (
                                <article
                                    key={order._id}
                                    className="overflow-hidden rounded-xl bg-white shadow-sm border border-gray-200/60"
                                >
                                    {/* Order Top Bar */}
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
                                                    Placed On
                                                </span>
                                                <span className="font-medium text-black">
                                                    {formatDate(order.createdAt)}
                                                </span>
                                            </div>

                                            <div>
                                                <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                                                    Total Amount
                                                </span>
                                                <span className="font-serif font-semibold text-black">
                                                    ₹{order.price?.amount?.toLocaleString("en-IN")}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700 border border-emerald-200">
                                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                                                Paid Online
                                            </span>
                                        </div>
                                    </div>

                                    {/* Order Tracking Stepper */}
                                    <div className="border-b border-gray-100 bg-white px-6 py-6 sm:px-10">
                                        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-400">
                                            Live Delivery Progress
                                        </p>

                                        <div className="relative">
                                            {/* Stepper Line Background */}
                                            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-gray-200 hidden sm:block" />
                                            {/* Stepper Line Active Progress */}
                                            <div
                                                className="absolute left-6 top-1/2 -translate-y-1/2 h-1 bg-black transition-all duration-500 hidden sm:block"
                                                style={{
                                                    width: `${(currentStep / (STATUS_STEPS.length - 1)) * 88}%`,
                                                }}
                                            />

                                            <div className="relative flex flex-col gap-4 sm:flex-row sm:justify-between">
                                                {STATUS_STEPS.map((step, idx) => {
                                                    const Icon = step.icon;
                                                    const isDone = idx <= currentStep;
                                                    const isCurrent = idx === currentStep;

                                                    return (
                                                        <div
                                                            key={step.key}
                                                            className="flex items-center gap-3 sm:flex-col sm:gap-2 text-left sm:text-center"
                                                        >
                                                            <div
                                                                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${isDone
                                                                    ? "bg-black text-white border-black"
                                                                    : "bg-white text-gray-400 border-gray-200"
                                                                    } ${isCurrent ? "ring-4 ring-black/10 scale-105" : ""}`}
                                                            >
                                                                <Icon size={18} />
                                                            </div>

                                                            <div>
                                                                <p
                                                                    className={`text-xs font-semibold uppercase tracking-wider ${isDone ? "text-black" : "text-gray-400"
                                                                        }`}
                                                                >
                                                                    {step.label}
                                                                </p>
                                                                {isCurrent && (
                                                                    <span className="text-[10px] text-emerald-600 font-medium">
                                                                        Current Status
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Order Content Grid (Items + Shipping Address) */}
                                    <div className="grid grid-cols-1 divide-y divide-gray-100 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                                        {/* Items List */}
                                        <div className="p-6 lg:col-span-8 space-y-4">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                                                Items in this Shipment ({order.orderItems?.length || 0})
                                            </p>

                                            <div className="divide-y divide-gray-100">
                                                {(order.orderItems || []).map((item, i) => {
                                                    const image =
                                                        item.images?.[0]?.url ||
                                                        "https://placehold.co/400x500?text=SNITCH";

                                                    return (
                                                        <div key={i} className="flex items-center gap-4 py-3">
                                                            <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                                                <img
                                                                    src={image}
                                                                    alt={item.title || "Product"}
                                                                    loading="lazy"
                                                                    decoding="async"
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            </div>

                                                            <div className="flex-1 min-w-0">
                                                                <h4 className="font-serif text-base font-medium truncate">
                                                                    {item.title || "Product Item"}
                                                                </h4>
                                                                <p className="text-xs text-gray-500 mt-0.5">
                                                                    Qty: <strong className="text-black">{item.quantity}</strong>
                                                                </p>
                                                            </div>

                                                            <div className="text-right">
                                                                <p className="font-serif text-sm font-semibold">
                                                                    ₹{((item.price?.amount || 0) * (item.quantity || 1)).toLocaleString("en-IN")}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {/* Shipping Address Details */}
                                        <div className="p-6 lg:col-span-4 bg-gray-50/50 space-y-3">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                                                Delivery Address
                                            </p>

                                            <div className="space-y-1.5 text-xs text-gray-700">
                                                <p className="font-semibold text-black text-sm">
                                                    {address.fullName || "Valued Customer"}
                                                </p>
                                                <p className="leading-relaxed">
                                                    {address.street || "Address provided at checkout"}
                                                </p>
                                                <p>
                                                    {address.city ? `${address.city}, ` : ""}
                                                    {address.state ? `${address.state} ` : ""}
                                                    {address.pincode ? `- ${address.pincode}` : ""}
                                                </p>

                                                {address.phone && (
                                                    <div className="mt-3 flex items-center gap-2 text-gray-600 pt-2 border-t border-gray-200">
                                                        <Phone size={14} />
                                                        <span>+91 {address.phone}</span>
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
            </main>
        </div>
    );
};

export default MyOrdersPage;
