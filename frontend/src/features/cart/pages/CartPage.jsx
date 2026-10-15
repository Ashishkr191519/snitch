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

  useEffect(() => {
    handleGetCart();
  }, []);

  const handleCheckOut = async () => {
    try {
      const order = await handleCreateCartOrder();
      if (!order || !order.id) {
        console.error("Order creation returned invalid data");
        return;
      }
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_TmozXqWeq3uDHI",
        amount: order.amount, // Amount in paise
        currency: order.currency,
        name: "SNITCH",
        description: "Order Checkout",
        order_id: order.id, // Generate order_id on server
        handler: async (response) => {
          const isValid = await handleVerifyCartOrder(response);
          if (isValid) {
            navigate(
              `/home/cart/order-success?order_id=${response.razorpay_order_id}`,
            );
          }
        },
        prefill: {
          name: user?.fullname,
          email: user?.email,
          contact: user?.contact,
        },
        theme: {
          color: "#111827",
        },
      };

      const razorpayInstance = new Razorpay(options);
      razorpayInstance.open();
    } catch (err) {
      console.error("Checkout Error:", err);
    }
  };

  // Total quantity of all cart items
  const totalQuantity = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 0),
    0,
  );

  // Calculate subtotal using cart item prices
  const subtotal = cartItems.reduce((total, item) => {
    const price = Number(item.price?.amount) || 0;
    const quantity = Number(item.quantity) || 0;

    return total + price * quantity;
  }, 0);

  // Format price
  const formatPrice = (amount) =>
    new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);

  const currencySymbol = currency === "INR" || !currency ? "₹" : `${currency} `;

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-[#1a1c1c]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-[#f9f9f9]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <Link
              to="/home"
              aria-label="Home"
              className="transition-colors hover:text-gray-500"
            >
              <Home size={20} />
            </Link>

            <Link
              to="/home"
              className="font-serif text-xl uppercase tracking-[0.2em]"
            >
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

      <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 md:py-12">
        {/* Return */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/home"
            className="group flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-gray-500 transition-colors hover:text-black"
          >
            <ArrowLeft
              size={17}
              className="transition-transform group-hover:-translate-x-1"
            />
            Return to Store
          </Link>

          <span className="text-[10px] uppercase tracking-[0.16em] text-gray-500">
            {cartItems.length > 0
              ? `Secure Bag (${cartItems.length} ${
                  cartItems.length === 1 ? "Item" : "Items"
                })`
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
            <ShoppingBag
              size={48}
              strokeWidth={1}
              className="mx-auto mb-5 text-gray-400"
            />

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

                // Aggregation returns the selected variant as an object
                const variant = product?.variants;

                const isExpanded = expandedItems[item._id];

                const unitPrice = Number(item.price?.amount) || 0;
                const quantity = Number(item.quantity) || 0;
                const itemTotal = unitPrice * quantity;

                // Variant image first, product image as fallback
                const image =
                  variant?.images?.[0]?.url ||
                  product?.images?.[0]?.url ||
                  "https://placehold.co/500x600?text=SNITCH";

                // Attributes are a normal object in aggregation output
                const attributes = variant?.attributes
                  ? Object.entries(variant.attributes)
                  : [];

                return (
                  <article
                    key={item._id}
                    className="rounded-lg bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:gap-6">
                      {/* Image */}
                      <div className="h-64 w-full shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:h-48 sm:w-40">
                        <img
                          src={image}
                          alt={product?.title || "Product"}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <h2 className="font-serif text-xl leading-snug">
                              {product?.title || "Product"}
                            </h2>

                            <button
                              type="button"
                              aria-label="Remove item"
                              onClick={() =>
                                handleRemoveCartItem({
                                  productId: product?._id,
                                  variantId: item.variants,
                                })
                              }
                              className="flex items-center gap-1 text-gray-500 transition hover:text-red-600"
                            >
                              <Trash2 size={19} />

                              <span className="hidden text-[10px] uppercase tracking-wider sm:inline">
                                Remove
                              </span>
                            </button>
                          </div>

                          {/* Description */}
                          <div className="mt-2">
                            <p
                              className={`text-sm leading-6 text-gray-500 ${
                                !isExpanded ? "line-clamp-2" : ""
                              }`}
                            >
                              {product?.description}
                            </p>

                            <button
                              type="button"
                              onClick={() =>
                                setExpandedItems((prev) => ({
                                  ...prev,
                                  [item._id]: !prev[item._id],
                                }))
                              }
                              className="mt-2 text-[10px] font-medium uppercase tracking-[0.15em] text-black underline underline-offset-4 transition hover:text-gray-500"
                            >
                              {isExpanded ? "Show Less" : "Learn More"}
                            </button>
                          </div>

                          {/* Variant Information */}
                          {attributes.map(([key, value]) => (
                            <div
                              key={key}
                              className="mt-2 flex items-baseline gap-2"
                            >
                              <span className="text-[10px] uppercase tracking-widest text-gray-500">
                                {key}:
                              </span>

                              <span className="text-sm font-medium capitalize">
                                {String(value)}
                              </span>
                            </div>
                          ))}

                          {/* Unit Price */}
                          <div className="mt-3 flex items-baseline gap-2">
                            <span className="text-[10px] uppercase tracking-widest text-gray-500">
                              Unit Price:
                            </span>

                            <span className="text-sm font-semibold">
                              {currencySymbol}
                              {formatPrice(unitPrice)} each
                            </span>
                          </div>
                        </div>

                        {/* Quantity + Total */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                          {/* Quantity */}
                          <div className="flex items-center rounded-lg bg-gray-100 p-1">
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
                              className="flex h-8 w-8 items-center justify-center rounded transition hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              <Minus size={16} />
                            </button>

                            <span className="w-12 text-center text-sm font-semibold">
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

                          {/* Item Total */}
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
                    <span className="text-sm text-gray-500">
                      Total Quantity
                    </span>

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
                    <span className="text-sm text-gray-500">
                      Standard Shipping
                    </span>

                    <span className="text-[11px] font-semibold uppercase tracking-wider">
                      Complimentary
                    </span>
                  </div>
                </div>

                <div className="h-px bg-gray-200" />

                {/* Final Total */}
                <div className="flex items-end justify-between">
                  <div>
                    <span className="block font-serif text-xl uppercase tracking-wide">
                      Final Total
                    </span>

                    <span className="text-xs text-gray-500">
                      Inclusive of all taxes
                    </span>
                  </div>

                  <span className="font-serif text-2xl font-bold">
                    {currencySymbol}
                    {formatPrice(subtotal)}
                  </span>
                </div>

                {/* Checkout */}
                <button
                  onClick={handleCheckOut}
                  type="button"
                  className="group flex w-full items-center justify-center gap-3 rounded-lg bg-black px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-white transition hover:bg-gray-700 active:scale-[0.99]"
                >
                  <span>Proceed to Buy</span>

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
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
            <span className="text-[10px] uppercase tracking-wider">
              Privacy & Terms
            </span>

            <span className="text-[10px] uppercase tracking-wider">
              Client Care
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Cart;
