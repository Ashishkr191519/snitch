import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  Home,
  Trash2,
  Minus,
  Plus,
  ShieldCheck,
  Package,
  RefreshCcw,
  Lock,
  ShoppingBag,
  X,
  MapPin,
  Phone,
  User as UserIcon,
} from "lucide-react";
import { useCart } from "../hook/useCart";
import { useRazorpay } from "react-razorpay";

const Cart = () => {
  const {
    handleGetCart,
    handleDecrementCartItem,
    handleIncrementCartItem,
    handleRemoveCartItem,
    handleCreateCartOrder,
    handleVerifyCartOrder,
  } = useCart();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const currency = useSelector((state) => state.cart.currency);
  const user = useSelector((state) => state.auth.user);
  const { error, isLoading, Razorpay } = useRazorpay();

  const [expandedItems, setExpandedItems] = useState({});
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [addressError, setAddressError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Address form state (auto-prefilled with user's saved info if available)
  const [addressForm, setAddressForm] = useState({
    fullName: user?.fullname || "",
    phone: user?.contact || "",
    street: user?.address?.street || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    pincode: user?.address?.pincode || "",
  });

  useEffect(() => {
    handleGetCart();
  }, []);

  // Update address form when user data loads or changes
  useEffect(() => {
    if (user) {
      setAddressForm((prev) => ({
        fullName: prev.fullName || user.fullname || "",
        phone: prev.phone || user.contact || "",
        street: prev.street || user.address?.street || "",
        city: prev.city || user.address?.city || "",
        state: prev.state || user.address?.state || "",
        pincode: prev.pincode || user.address?.pincode || "",
      }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddressForm((prev) => ({ ...prev, [name]: value }));
    setAddressError("");
  };

  // Open modal on "Proceed to Buy"
  const handleProceedToBuy = () => {
    setAddressError("");
    setShowAddressModal(true);
  };

  // Confirm Address and trigger Razorpay
  const handleConfirmAndPay = async (e) => {
    e.preventDefault();

    if (!addressForm.fullName.trim()) {
      setAddressError("Please enter recipient's full name");
      return;
    }
    if (!addressForm.phone.trim() || addressForm.phone.replace(/\D/g, "").length < 10) {
      setAddressError("Please enter a valid 10-digit mobile number for delivery updates");
      return;
    }
    if (!addressForm.street.trim()) {
      setAddressError("Please enter your flat / house no. and street address");
      return;
    }
    if (!addressForm.city.trim()) {
      setAddressError("Please enter city");
      return;
    }
    if (!addressForm.state.trim()) {
      setAddressError("Please enter state");
      return;
    }
    if (!addressForm.pincode.trim() || addressForm.pincode.replace(/\D/g, "").length < 6) {
      setAddressError("Please enter a valid 6-digit pincode");
      return;
    }

    try {
      setIsProcessing(true);
      const order = await handleCreateCartOrder(addressForm);

      if (!order || !order.id) {
        setAddressError("Failed to initialize order. Please try again.");
        setIsProcessing(false);
        return;
      }

      setShowAddressModal(false);

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_TmozXqWeq3uDHI",
        amount: order.amount,
        currency: order.currency,
        name: "SNITCH",
        description: "Order Checkout",
        order_id: order.id,
        handler: async (response) => {
          const isValid = await handleVerifyCartOrder(response);
          if (isValid) {
            navigate(`/home/cart/order-success?order_id=${response.razorpay_order_id}`);
          }
        },
        prefill: {
          name: addressForm.fullName || user?.fullname,
          email: user?.email,
          contact: addressForm.phone || user?.contact,
        },
        theme: {
          color: "#111827",
        },
      };

      const razorpayInstance = new Razorpay(options);
      razorpayInstance.open();
    } catch (err) {
      console.error("Checkout Error:", err);
      setAddressError("Payment initialization failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const totalQuantity = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 0),
    0,
  );

  const subtotal = cartItems.reduce((total, item) => {
    const price = Number(item.price?.amount) || 0;
    const quantity = Number(item.quantity) || 0;
    return total + price * quantity;
  }, 0);

  const formatPrice = (amount) =>
    new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);

  const currencySymbol = currency === "INR" || !currency ? "₹" : `${currency} `;

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-[#1a1c1c]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-black/5 bg-[#f9f9f9]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <Link to="/home" aria-label="Home" className="transition-colors hover:text-gray-500">
              <Home size={20} />
            </Link>
            <Link to="/home" className="font-serif text-xl uppercase tracking-[0.2em]">
              SNITCH
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-xs uppercase tracking-[0.15em] text-gray-500 sm:block">
              Shopping Bag
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white">
              <ShoppingBag size={16} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/home"
            className="group flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-gray-500 transition-colors hover:text-black"
          >
            <ArrowLeft size={17} className="transition-transform group-hover:-translate-x-1" />
            Return to Store
          </Link>

          <span className="text-[10px] uppercase tracking-[0.16em] text-gray-500">
            {cartItems.length > 0
              ? `Secure Bag (${cartItems.length} ${cartItems.length === 1 ? "Item" : "Items"})`
              : "Your Bag is Empty"}
          </span>
        </div>

        {/* Heading */}
        <div className="mb-8 flex flex-col gap-2 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
              Review Selection
            </span>
            <h1 className="mt-1 font-serif text-4xl uppercase tracking-tight md:text-5xl">
              Your Cart
            </h1>
          </div>
          <p className="text-xs text-gray-500">
            {totalQuantity} {totalQuantity === 1 ? "item" : "items"}
          </p>
        </div>

        {/* Empty Cart */}
        {cartItems.length === 0 ? (
          <div className="rounded-lg bg-white px-6 py-20 text-center shadow-sm">
            <ShoppingBag size={48} strokeWidth={1} className="mx-auto mb-5 text-gray-400" />
            <h2 className="font-serif text-3xl">Your Bag is Empty</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              Discover timeless essentials crafted for your everyday style.
            </p>
            <Link
              to="/home"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-black px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-gray-700"
            >
              Continue Shopping
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Cart Items */}
            <section className="space-y-6 lg:col-span-7 xl:col-span-8">
              {cartItems.map((item) => {
                const product = item.product;
                const variant = product?.variants;
                const unitPrice = Number(item.price?.amount) || 0;
                const quantity = Number(item.quantity) || 0;
                const itemTotal = unitPrice * quantity;

                const image =
                  variant?.images?.[0]?.url ||
                  product?.images?.[0]?.url ||
                  "https://placehold.co/500x600?text=SNITCH";

                const attributes = variant?.attributes
                  ? Object.entries(variant.attributes)
                  : [];

                return (
                  <article key={item._id} className="rounded-lg bg-white p-5 shadow-sm sm:p-6">
                    <div className="flex flex-col gap-5 sm:flex-row sm:gap-6">
                      <div className="h-64 w-full shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:h-48 sm:w-40">
                        <img
                          src={image}
                          alt={product?.title || "Product"}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <h2 className="font-serif text-xl leading-snug">
                              {product?.title || "Product"}
                            </h2>
                            <button
                              onClick={() =>
                                handleRemoveCartItem({
                                  productId: product?._id,
                                  variantId: item.variants,
                                })
                              }
                              type="button"
                              aria-label="Remove item"
                              className="text-gray-400 transition hover:text-black"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>

                          <div className="mt-2 flex items-center gap-3">
                            <span className="font-serif text-lg font-semibold">
                              {currencySymbol}
                              {formatPrice(unitPrice)}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-gray-500">
                              Unit Price
                            </span>
                          </div>

                          {attributes.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {attributes.map(([key, value]) => (
                                <span
                                  key={key}
                                  className="inline-flex items-center rounded bg-gray-100 px-2.5 py-1 text-[11px] uppercase tracking-wider text-gray-600"
                                >
                                  {key}: <strong className="ml-1 text-black">{value}</strong>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                          <div className="flex items-center rounded-lg border border-gray-200 bg-gray-50 p-1">
                            <button
                              disabled={quantity <= 1}
                              onClick={() =>
                                handleDecrementCartItem({
                                  productId: product?._id,
                                  variantId: item.variants,
                                })
                              }
                              type="button"
                              aria-label="Decrease quantity"
                              className="flex h-8 w-8 items-center justify-center rounded transition hover:bg-white disabled:opacity-30 disabled:hover:bg-transparent"
                            >
                              <Minus size={16} />
                            </button>

                            <span className="w-10 text-center font-medium text-sm">
                              {quantity}
                            </span>

                            <button
                              onClick={() =>
                                handleIncrementCartItem({
                                  productId: product?._id,
                                  variantId: item.variants,
                                })
                              }
                              type="button"
                              aria-label="Increase quantity"
                              className="flex h-8 w-8 items-center justify-center rounded transition hover:bg-white"
                            >
                              <Plus size={16} />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="block text-[10px] uppercase tracking-[0.14em] text-gray-500">
                              Item Subtotal
                            </span>
                            <span className="font-serif text-xl font-semibold">
                              {currencySymbol}
                              {formatPrice(itemTotal)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* Trust Section */}
              <div className="grid grid-cols-1 gap-4 rounded-lg bg-gray-100/70 p-5 text-center sm:grid-cols-3 sm:text-left">
                <div className="flex items-center justify-center gap-3 sm:justify-start">
                  <ShieldCheck size={22} />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider">
                      100% Genuine
                    </p>
                    <p className="text-xs text-gray-500">Quality products</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3 sm:justify-start">
                  <Package size={22} />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider">
                      Secure Packaging
                    </p>
                    <p className="text-xs text-gray-500">Carefully packed</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3 sm:justify-start">
                  <RefreshCcw size={22} />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider">
                      Easy Exchange
                    </p>
                    <p className="text-xs text-gray-500">Simple process</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Order Summary */}
            <aside className="lg:sticky lg:top-28 lg:col-span-5 xl:col-span-4">
              <div className="space-y-6 rounded-lg bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <h2 className="font-serif text-xl uppercase tracking-tight">
                    Order Summary
                  </h2>
                  <span className="text-[10px] font-medium uppercase tracking-widest text-gray-500">
                    Standard
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Total Quantity</span>
                    <span className="text-sm font-medium">
                      {totalQuantity} {totalQuantity === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Subtotal</span>
                    <span className="text-sm font-medium">
                      {currencySymbol}
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Standard Shipping</span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider">
                      Complimentary
                    </span>
                  </div>
                </div>

                <div className="h-px bg-gray-200" />

                <div className="flex items-end justify-between">
                  <div>
                    <span className="block font-serif text-xl uppercase tracking-wide">
                      Final Total
                    </span>
                    <span className="text-xs text-gray-500">Inclusive of all taxes</span>
                  </div>
                  <span className="font-serif text-2xl font-bold">
                    {currencySymbol}
                    {formatPrice(subtotal)}
                  </span>
                </div>

                {/* Proceed to Buy button opens Address Modal */}
                <button
                  onClick={handleProceedToBuy}
                  type="button"
                  className="group flex w-full items-center justify-center gap-3 rounded-lg bg-black px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-white transition hover:bg-gray-700 active:scale-[0.99]"
                >
                  <span>Proceed to Buy</span>
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </button>

                <div className="flex items-center justify-center gap-2 text-gray-500">
                  <Lock size={15} />
                  <span className="text-[10px] uppercase tracking-widest">
                    Secure Checkout
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>

      {/* ==================== DELIVERY ADDRESS MODAL ==================== */}
      {showAddressModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-2.5">
                <MapPin size={22} className="text-black" />
                <h3 className="font-serif text-2xl">Delivery Details</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddressModal(false)}
                className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-black transition"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mt-3 text-xs text-gray-500">
              Please confirm your delivery address and mobile number for dispatch updates.
            </p>

            {addressError && (
              <div className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-600 border border-red-200">
                {addressError}
              </div>
            )}

            <form onSubmit={handleConfirmAndPay} className="mt-5 space-y-4">
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-gray-600">
                  Recipient Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={addressForm.fullName}
                  onChange={handleInputChange}
                  placeholder="e.g. Ashish Kumar"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-gray-600">
                  Mobile Number * (For courier call/SMS)
                </label>
                <div className="relative mt-1">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-gray-500 font-medium">
                    +91
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    maxLength={10}
                    value={addressForm.phone}
                    onChange={handleInputChange}
                    placeholder="9876543210"
                    className="w-full rounded-lg border border-gray-300 py-2.5 pl-12 pr-3.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-gray-600">
                  Address (House / Flat No., Street, Area) *
                </label>
                <input
                  type="text"
                  name="street"
                  required
                  value={addressForm.street}
                  onChange={handleInputChange}
                  placeholder="e.g. Flat 402, Sunshine Apartments, MG Road"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-gray-600">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={addressForm.city}
                    onChange={handleInputChange}
                    placeholder="e.g. Delhi"
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-gray-600">
                    State *
                  </label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={addressForm.state}
                    onChange={handleInputChange}
                    placeholder="e.g. Delhi"
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
                  />
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-gray-600">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    maxLength={6}
                    value={addressForm.pincode}
                    onChange={handleInputChange}
                    placeholder="110001"
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddressModal(false)}
                  className="rounded-lg px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-gray-600 hover:bg-gray-100 transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="flex items-center gap-2 rounded-lg bg-black px-6 py-3 text-xs font-medium uppercase tracking-wider text-white hover:bg-gray-800 disabled:opacity-50 transition"
                >
                  {isProcessing ? "Processing..." : `Confirm & Pay ${currencySymbol}${formatPrice(subtotal)}`}
                  <ArrowRight size={15} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 border-t border-black/5 bg-gray-100">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-gray-500 md:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <span className="font-serif text-lg uppercase tracking-[0.15em] text-black">
              SNITCH
            </span>
            <span className="text-[10px]">© 2026</span>
          </div>
          <div className="flex gap-6">
            <span className="text-[10px] uppercase tracking-wider">Privacy & Terms</span>
            <span className="text-[10px] uppercase tracking-wider">Client Care</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Cart;
