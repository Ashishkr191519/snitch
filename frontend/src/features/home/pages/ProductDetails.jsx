import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Expand,
  Heart,
  Search,
  ShoppingBag,
  User,
  Share2,
  X,
  Minus,
  Plus,
  Truck,
  RotateCcw,
  Lock,
  ArrowRight,
  Check,
} from "lucide-react";
import { useCart } from "../../cart/hook/useCart";
import { useWishlist } from "../../wishlist/hooks/useWishlist";
import { getSpecificProduct } from "../api/productFetchAPI";

const ProductDetails = () => {
  const navigate = useNavigate();
  const { productId } = useParams();

  const { handleAddToCart } = useCart();
  const { handleAddToWishlist, handleDeleteWishList } = useWishlist();

  const wishlistItems = useSelector((state) => state.wishlist?.items) || [];
  const cart = useSelector((state) => state.cart?.cart) || [];
  const user = useSelector((state) => state.auth?.user);

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // ==========================================
  // VARIANT
  // ==========================================

  const [selectedVariant, setSelectedVariant] = useState(null);

  // ==========================================
  // IMAGE
  // ==========================================

  const [currentIndex, setCurrentIndex] = useState(0);

  // ==========================================
  // QUANTITY
  // ==========================================

  const [quantity, setQuantity] = useState(1);

  // ==========================================
  // UI STATES
  // ==========================================

  const [openAccordion, setOpenAccordion] = useState(null);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [addedToBag, setAddedToBag] = useState(false);
  const [isAddingToBag, setIsAddingToBag] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  // ==========================================
  // DESCRIPTION
  // ==========================================

  const [showFullDescription, setShowFullDescription] = useState(false);

  // ==========================================
  // FETCH PRODUCT
  // ==========================================

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);

        const data = await getSpecificProduct(productId);
        const fetchedProduct = data.specificProduct;

        setProduct(fetchedProduct);
        setSelectedVariant(null);
        setCurrentIndex(0);
        setQuantity(1);
        setZoomed(false);
        setAddedToBag(false);
        setShowFullDescription(false);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  // ==========================================
  // VARIANT SELECTED
  // ==========================================

  const isVariantSelected = Boolean(selectedVariant);

  // ==========================================
  // IMAGES
  // ==========================================

  const images = useMemo(() => {
    if (selectedVariant) {
      if (selectedVariant.images?.length > 0) {
        return selectedVariant.images.slice(0, 7);
      }
      return product?.images?.slice(0, 7) || [];
    }

    return product?.images?.slice(0, 7) || [];
  }, [product, selectedVariant]);

  const currentImage = images[currentIndex]?.url;

  // ==========================================
  // PRICE
  // ==========================================

  const price = selectedVariant?.price?.amount ?? product?.price?.amount ?? 0;

  const currency =
    selectedVariant?.price?.currency ?? product?.price?.currency ?? "INR";

  const formatPrice = (amount) => {
    return Number(amount).toLocaleString("en-IN");
  };

  const currencySymbol =
    currency === "INR"
      ? "₹"
      : currency === "USD"
        ? "$"
        : currency === "EUR"
          ? "€"
          : currency;

  // ==========================================
  // STOCK
  // ==========================================

  const stock = isVariantSelected ? Number(selectedVariant?.stock ?? 0) : 0;
  const isOutOfStock = isVariantSelected && stock <= 0;
  const canPurchase = isVariantSelected && !isOutOfStock;

  // ==========================================
  // VARIANT ATTRIBUTES
  // ==========================================

  const getVariantAttributes = (variant) => {
    if (!variant?.attributes) {
      return {};
    }

    if (variant.attributes instanceof Map) {
      return Object.fromEntries(variant.attributes);
    }

    return variant.attributes;
  };

  // ==========================================
  // SELECT VARIANT
  // ==========================================

  const handleVariantSelect = (variant) => {
    setSelectedVariant(variant);
    setCurrentIndex(0);
    setZoomed(false);
    setQuantity(1);
    setAddedToBag(false);
    setShowFullDescription(false);
  };

  const handleBuyNow = async () => {
    if (!isVariantSelected || !selectedVariant?._id) {
      setToastMessage("Please select a size first");
      setShowToast(true);
      return;
    }

    if (!canPurchase || isBuyingNow || isAddingToBag) {
      return;
    }

    try {
      setIsBuyingNow(true);

      await handleAddToCart({
        productId: product._id,
        variantId: selectedVariant._id,
        quantity: 1,
      });

      navigate("/home/cart");
    } catch (error) {
      console.error("Buy Now Error:", error);
      setToastMessage("Failed to proceed to checkout");
      setShowToast(true);
    } finally {
      setIsBuyingNow(false);
    }
  };

  // ==========================================
  // IMAGE FUNCTIONS
  // ==========================================

  const selectImage = (index) => {
    setCurrentIndex(index);
    setZoomed(false);
  };

  const prevImage = () => {
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    setZoomed(false);
  };

  const nextImage = () => {
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    setZoomed(false);
  };

  // ==========================================
  // QUANTITY
  // ==========================================

  const updateQuantity = (delta) => {
    if (!isVariantSelected || isOutOfStock) {
      return;
    }

    setQuantity((prev) => {
      const newQuantity = prev + delta;

      if (newQuantity < 1) {
        return 1;
      }

      if (newQuantity > stock) {
        return Math.min(5, stock);
      }

      return Math.min(5, newQuantity);
    });
  };

  // ==========================================
  // ACCORDION
  // ==========================================

  const toggleAccordion = (id) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  // ==========================================
  // WISHLIST (CONNECTED TO BACKEND)
  // ==========================================

  const isWishlisted = wishlistItems.some((item) => {
    const id = typeof item === "object" ? item._id : item;
    return String(id) === String(product?._id);
  });

  const toggleWishlist = async () => {
    if (!product?._id) return;

    try {
      if (isWishlisted) {
        await handleDeleteWishList(product._id);
        setToastMessage("Removed from your wishlist");
      } else {
        await handleAddToWishlist(product._id);
        setToastMessage("Saved to your wishlist");
      }
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 2500);
    } catch (error) {
      console.error("Wishlist error:", error);
    }
  };

  // ==========================================
  // ADD TO BAG
  // ==========================================

  const addToBagAction = async () => {
    if (!isVariantSelected || !selectedVariant?._id) {
      setToastMessage("Please select a size first");
      setShowToast(true);
      return;
    }

    if (!canPurchase || isAddingToBag || isBuyingNow) {
      return;
    }

    if (!product?._id) {
      return;
    }

    try {
      setIsAddingToBag(true);
      const response = await handleAddToCart({
        productId: product._id,
        variantId: selectedVariant._id,
        quantity,
      });

      setAddedToBag(true);
      setToastMessage(`${product.title} Added To Atelier Bag`);
      setShowToast(true);

      setTimeout(() => {
        setShowToast(false);
        setAddedToBag(false);
      }, 3000);
    } catch (error) {
      console.error("Add to cart failed:", error);
      setToastMessage("Failed to add to bag");
      setShowToast(true);
    } finally {
      setIsAddingToBag(false);
    }
  };

  // ==========================================
  // SHARE
  // ==========================================

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.title || "Product",
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setToastMessage("Link copied to clipboard");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2200);
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f9f9f9] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-black border-t-transparent animate-spin" />
          <span className="text-xs uppercase tracking-widest text-[#555]">
            Loading Atelier Item...
          </span>
        </div>
      </div>
    );
  }

  // ==========================================
  // PRODUCT NOT FOUND
  // ==========================================

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f9f9f9] flex items-center justify-center">
        <span className="text-xs uppercase tracking-[0.2em]">
          Product Not Found
        </span>
      </div>
    );
  }

  // ==========================================
  // CURRENT VARIANT ATTRIBUTES
  // ==========================================

  const selectedAttributes = selectedVariant
    ? getVariantAttributes(selectedVariant)
    : {};

  return (
    <div className="min-h-screen w-full bg-[#f9f9f9] text-[#1a1c1c] antialiased font-sans">
      {/* ==========================================
          HEADER
      ========================================== */}

      <header className="fixed top-0 left-0 w-full z-50 bg-[#f9f9f9]/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-16 w-full px-4 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button
              onClick={() => navigate("/home")}
              className="font-serif text-xl uppercase tracking-widest cursor-pointer bg-transparent border-none p-0"
            >
              SNITCH
            </button>

            <nav className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => navigate("/home")}
                className="text-[11px] uppercase tracking-[0.12em] text-[#444748] hover:text-black transition-colors cursor-pointer"
              >
                Shop
              </button>

              <button
                onClick={() => navigate("/home/mens")}
                className="text-[11px] uppercase tracking-[0.12em] text-[#444748] hover:text-black transition-colors cursor-pointer"
              >
                Men
              </button>

              <button
                onClick={() => navigate("/home/womens")}
                className="text-[11px] uppercase tracking-[0.12em] text-[#444748] hover:text-black transition-colors cursor-pointer"
              >
                Women
              </button>

              <button
                onClick={() => navigate("/home/kids")}
                className="text-[11px] uppercase tracking-[0.12em] text-[#444748] hover:text-black transition-colors cursor-pointer"
              >
                Kids
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {/* Wishlist Header Icon with Dynamic Badge */}
            <button
              type="button"
              onClick={() => navigate("/home/wishlist")}
              aria-label="Wishlist"
              className="w-9 h-9 flex items-center justify-center hover:text-black relative cursor-pointer"
            >
              <Heart size={20} strokeWidth={1.7} />
              {wishlistItems.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-black text-white text-[9px] rounded-full flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </button>

            {/* Shopping Bag Header Icon with Count */}
            <button
              onClick={() => navigate("/home/cart")}
              type="button"
              aria-label="Cart"
              className="w-9 h-9 flex items-center justify-center relative cursor-pointer"
            >
              <ShoppingBag size={20} strokeWidth={1.7} />
              {cart?.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-black text-white text-[9px] rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate("/home")}
              className="w-8 h-8 rounded-full bg-black flex items-center justify-center ml-1 text-white text-xs font-semibold cursor-pointer"
              title={user?.fullname || "Account"}
            >
              {user?.fullname?.[0]?.toUpperCase() || <User size={15} />}
            </button>
          </div>
        </div>
      </header>

      {/* ==========================================
          MAIN
      ========================================== */}

      <main className="w-full pt-20 bg-[#f9f9f9]">
        <div className="w-full max-w-[1720px] mx-auto px-4 md:px-12 py-2 md:py-4">
          {/* EDITORIAL BAR */}

          <div className="flex items-center justify-between pb-1 text-[#444748] text-[10px] uppercase tracking-[0.14em] border-b border-[#e8e8e8]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-black shrink-0" />

              <span className="text-black font-semibold tracking-widest whitespace-nowrap">
                AUTUMN / WINTER 2025
              </span>

              <span className="text-[#c7c7c7] hidden sm:inline">/</span>

              <span className="truncate hidden sm:inline">
                {product.category || "Apparel"}
              </span>

              <span className="text-[#c7c7c7] hidden md:inline">/</span>

              <span className="truncate text-black font-medium hidden md:inline">
                {product.title}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="hidden sm:inline text-[#777]">
                SKU: {product._id?.slice(-8)}
              </span>

              <button
                type="button"
                onClick={handleShare}
                className="flex items-center gap-1 hover:text-black transition-colors cursor-pointer"
              >
                <Share2 size={12} />
                <span className="hidden sm:inline">Share</span>
              </button>
            </div>
          </div>

          {/* TWO COLUMN GRID */}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pt-4">
            {/* ==========================================
                GALLERY (LEFT)
            ========================================== */}

            <section
              aria-label="Product Media Gallery"
              className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4"
            >
              {/* THUMBNAILS */}

              <div className="flex md:flex-col gap-2.5 overflow-x-auto md:overflow-y-auto max-h-[720px] shrink-0 no-scrollbar">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View angle ${idx + 1}`}
                    onClick={() => selectImage(idx)}
                    className={`relative w-16 h-20 md:w-20 md:h-26 overflow-hidden bg-[#edeeef] shrink-0 transition-all ${currentIndex === idx
                        ? "ring-1 ring-black opacity-100"
                        : "opacity-60 hover:opacity-100"
                      }`}
                  >
                    <img
                      src={img.url}
                      alt={img.alt || `Thumbnail ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* MAIN HERO IMAGE */}

              <div className="relative flex-1 bg-[#edeeef] overflow-hidden aspect-[3/4] max-h-[740px]">
                {currentImage ? (
                  <img
                    src={currentImage}
                    alt={product.title}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className={`w-full h-full object-cover transition-transform duration-300 ${zoomed ? "scale-150 cursor-zoom-out" : "cursor-zoom-in"
                      }`}
                    onClick={() => setZoomed(!zoomed)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-widest text-[#777]">
                    No Image Provided
                  </div>
                )}

                {/* OVERLAY BADGES */}

                <div className="absolute top-4 left-4 flex flex-col gap-1.5 pointer-events-none">
                  <span className="bg-black text-white text-[9px] uppercase tracking-[0.14em] px-2.5 py-1 font-semibold">
                    Atelier Exclusive
                  </span>

                  {product.category && (
                    <span className="bg-white/90 backdrop-blur-sm text-black text-[9px] uppercase tracking-[0.14em] px-2 py-0.5 font-medium">
                      {product.category}
                    </span>
                  )}
                </div>

                {/* CONTROLS */}

                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Toggle Zoom"
                    onClick={() => setZoomed(!zoomed)}
                    className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-black hover:bg-white shadow-sm transition-colors"
                  >
                    <Expand size={14} />
                  </button>

                  <div className="flex bg-white/90 backdrop-blur-sm rounded-full shadow-sm">
                    <button
                      type="button"
                      aria-label="Previous view"
                      onClick={prevImage}
                      className="w-8 h-8 flex items-center justify-center hover:bg-[#eeeeee] transition-colors rounded-l-full cursor-pointer"
                    >
                      <ChevronLeft size={16} />
                    </button>

                    <button
                      type="button"
                      aria-label="Next view"
                      onClick={nextImage}
                      className="w-8 h-8 flex items-center justify-center hover:bg-[#eeeeee] transition-colors rounded-r-full cursor-pointer"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* ==========================================
                PRODUCT INFORMATION (RIGHT)
            ========================================== */}

            <section
              aria-label="Product Specifications"
              className="lg:col-span-5 flex flex-col justify-start w-full"
            >
              {/* HEADER WITH REAL WISHLIST BUTTON */}

              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="text-[10px] uppercase tracking-widest text-[#444748] flex items-center gap-2">
                    <span>AUTUMN / WINTER 2025</span>
                    <span className="text-[#dadada]">·</span>
                    <span className="text-black font-semibold">
                      ATELIER DROP 03
                    </span>
                  </div>

                  <h1 className="font-serif text-[28px] md:text-[38px] leading-tight tracking-tight mt-1">
                    {product.title}
                  </h1>
                </div>

                {/* REAL WISHLIST TOGGLE BUTTON */}
                <button
                  type="button"
                  aria-label="Save to Wishlist"
                  onClick={toggleWishlist}
                  className="w-11 h-11 shrink-0 flex items-center justify-center bg-[#f3f3f3] hover:bg-[#e8e8e8] rounded-full transition-all cursor-pointer"
                  title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
                >
                  <Heart
                    size={20}
                    strokeWidth={1.6}
                    fill={isWishlisted ? "currentColor" : "none"}
                    className={
                      isWishlisted
                        ? "text-red-500 scale-110 transition-transform"
                        : "text-black hover:scale-105 transition-transform"
                    }
                  />
                </button>
              </div>

              {/* PRICE */}

              <div className="py-2 flex items-baseline gap-2 flex-wrap">
                <span className="font-serif text-[28px] text-black tracking-tight font-semibold">
                  {currencySymbol}
                  {formatPrice(price)}
                </span>

                <span className="text-xs text-[#555] uppercase tracking-wider">
                  {currency}
                </span>

                <span className="text-[11px] text-[#777] ml-2">
                  (Incl. of all taxes)
                </span>
              </div>

              {/* LIVE INVENTORY INDICATOR */}

              <div className="flex items-center gap-2 py-2 border-b border-[#e8e8e8]">
                <span
                  className={`w-2 h-2 rounded-full ${!isVariantSelected
                      ? "bg-[#999]"
                      : isOutOfStock
                        ? "bg-red-500"
                        : "bg-emerald-600 animate-pulse"
                    }`}
                />

                <span className="text-[10px] uppercase tracking-wider font-semibold">
                  {!isVariantSelected
                    ? "Select a Size / Variant"
                    : isOutOfStock
                      ? "Out of Stock"
                      : `${stock} Units Available`}
                </span>
              </div>

              {/* ==========================================
                  VARIANTS SELECTOR
              ========================================== */}

              {product.variants?.length > 0 && (
                <div className="flex flex-col gap-2 py-4 border-b border-[#e8e8e8]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider text-black font-semibold">
                      Select Size / Option
                    </span>

                    <span className="text-[10px] text-[#777] uppercase tracking-wider">
                      {product.variants.length}{" "}
                      {product.variants.length === 1 ? "Option" : "Options"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {product.variants.map((variant, index) => {
                      const attributes = getVariantAttributes(variant);
                      const isSelected = selectedVariant?._id === variant._id;
                      const variantStock = Number(variant.stock ?? 0);
                      const variantOutOfStock = variantStock <= 0;

                      return (
                        <button
                          key={variant._id || index}
                          type="button"
                          onClick={() => handleVariantSelect(variant)}
                          className={`p-3 text-left border rounded-lg transition-all cursor-pointer ${isSelected
                              ? "border-black bg-black text-white shadow-sm"
                              : variantOutOfStock
                                ? "border-[#e8e8e8] bg-[#f3f3f3] text-black opacity-60 hover:opacity-80"
                                : "border-[#e8e8e8] bg-[#f3f3f3] text-black hover:bg-[#e8e8e8]"
                            }`}
                        >
                          <div className="flex flex-col gap-1">
                            {Object.entries(attributes).map(([key, value]) => (
                              <div
                                key={key}
                                className="flex items-center justify-between gap-2"
                              >
                                <span className="text-[9px] uppercase tracking-wider opacity-70">
                                  {key}
                                </span>
                                <span className="text-[12px] font-bold">
                                  {value}
                                </span>
                              </div>
                            ))}

                            <div className="mt-2 pt-2 border-t border-current/20 text-[9px] uppercase tracking-wider flex items-center justify-between">
                              <span>
                                {variantOutOfStock
                                  ? "Sold Out"
                                  : `${variantStock} In Stock`}
                              </span>
                              {variant.price?.amount && (
                                <span className="font-semibold">
                                  {currencySymbol}
                                  {formatPrice(variant.price.amount)}
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ==========================================
                  SIZE GUIDE + QUANTITY
              ========================================== */}

              <div className="flex flex-col gap-2 py-4 border-b border-[#e8e8e8]">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-black font-semibold">
                    Quantity
                  </span>

                  <button
                    type="button"
                    onClick={() => setShowSizeGuide(true)}
                    className="text-[10px] text-[#444748] hover:text-black underline underline-offset-4 tracking-wider uppercase cursor-pointer"
                  >
                    Size Guide (cm / in)
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-[#777]">
                    Selected Units
                  </span>

                  <div className="flex items-center bg-[#f3f3f3] text-black rounded-md overflow-hidden">
                    <button
                      type="button"
                      disabled={!isVariantSelected || quantity <= 1 || isOutOfStock}
                      onClick={() => updateQuantity(-1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-[#e8e8e8] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <Minus size={15} />
                    </button>

                    <span className="w-10 text-center text-[12px] font-bold">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      disabled={
                        !isVariantSelected ||
                        isOutOfStock ||
                        quantity >= Math.min(stock || 0, 5)
                      }
                      onClick={() => updateQuantity(1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-[#e8e8e8] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>
              </div>

              {/* ==========================================
                  CTA ACTION BUTTONS
              ========================================== */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6">
                {/* ADD TO BAG */}
                <button
                  type="button"
                  disabled={!canPurchase || isAddingToBag || isBuyingNow}
                  onClick={addToBagAction}
                  className="w-full h-12 bg-transparent text-black border border-black hover:bg-black hover:text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-black font-semibold text-[11px] uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 rounded-lg cursor-pointer"
                >
                  {isAddingToBag ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                      <span>ADDING TO BAG...</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} strokeWidth={1.8} />
                      <span>
                        {!isVariantSelected
                          ? "SELECT SIZE OPTION"
                          : isOutOfStock
                            ? "OUT OF STOCK"
                            : addedToBag
                              ? "ADDED TO BAG ✓"
                              : "ADD TO BAG"}
                      </span>
                    </>
                  )}
                </button>

                {/* BUY NOW */}
                <button
                  type="button"
                  disabled={!canPurchase || isBuyingNow || isAddingToBag}
                  onClick={handleBuyNow}
                  className="w-full h-12 bg-black text-white hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-[11px] uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 rounded-lg shadow-sm cursor-pointer"
                >
                  {isBuyingNow ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      <span>PROCEEDING...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {!isVariantSelected
                          ? "SELECT SIZE OPTION"
                          : isOutOfStock
                            ? "OUT OF STOCK"
                            : "BUY NOW"}
                      </span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>

              {/* ==========================================
                  TRUST BADGES
              ========================================== */}

              <div className="grid grid-cols-3 gap-2 py-3 mt-4 text-center bg-white rounded-lg border border-gray-100 text-[#444748] text-[10px] uppercase tracking-wider">
                <div className="flex items-center justify-center gap-1.5 py-1">
                  <Truck size={14} strokeWidth={1.8} />
                  <span>Free Express Shipping</span>
                </div>

                <div className="flex items-center justify-center gap-1.5 py-1 border-x border-[#ececeb]">
                  <RotateCcw size={14} strokeWidth={1.8} />
                  <span>7-Day Return</span>
                </div>

                <div className="flex items-center justify-center gap-1.5 py-1">
                  <Lock size={14} strokeWidth={1.8} />
                  <span>100% Genuine</span>
                </div>
              </div>

              {/* ==========================================
                  ACCORDION / SPECS
              ========================================== */}

              <div className="mt-6 border-t border-[#e8e8e8] divide-y divide-[#e8e8e8]">
                {/* 1. DESCRIPTION */}
                <div className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleAccordion("desc")}
                    className="w-full flex items-center justify-between text-left text-xs uppercase tracking-widest font-semibold cursor-pointer"
                  >
                    <span>Product Description & Fabric</span>
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${openAccordion === "desc" ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {openAccordion === "desc" && (
                    <div className="pt-3 text-xs leading-relaxed text-[#45464c] space-y-2">
                      <p>{product.description}</p>
                      <p className="text-[11px] text-gray-400">
                        Crafted from premium fabrics designed for durability, structure, and breathable comfort.
                      </p>
                    </div>
                  )}
                </div>

                {/* 2. SHIPPING */}
                <div className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleAccordion("shipping")}
                    className="w-full flex items-center justify-between text-left text-xs uppercase tracking-widest font-semibold cursor-pointer"
                  >
                    <span>Dispatch & Delivery</span>
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${openAccordion === "shipping" ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {openAccordion === "shipping" && (
                    <div className="pt-3 text-xs leading-relaxed text-[#45464c] space-y-1">
                      <p>• Dispatched within 24-48 hours via premium express couriers.</p>
                      <p>• Delivery timeline: 3-5 business days across India.</p>
                      <p>• Real-time parcel tracking provided via Live Stepper.</p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* ==========================================
          DYNAMIC TOAST NOTIFICATION
      ========================================== */}

      <div
        className={`fixed bottom-6 right-6 z-50 bg-black text-white px-5 py-3 rounded-lg text-xs font-medium tracking-wide transition-all duration-300 flex items-center gap-3 shadow-xl ${showToast
            ? "translate-y-0 opacity-100"
            : "translate-y-20 opacity-0 pointer-events-none"
          }`}
      >
        <Check size={16} className="text-emerald-400" />
        <span>{toastMessage || `${product.title} Added To Atelier Bag`}</span>
      </div>

      {/* SIZE GUIDE MODAL */}
      {showSizeGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setShowSizeGuide(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black cursor-pointer"
            >
              <X size={20} />
            </button>
            <h3 className="text-base font-semibold mb-1">Standard Size Chart</h3>
            <p className="text-xs text-gray-500 mb-4">Measurements in inches</p>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-gray-400 uppercase text-[10px]">
                  <th className="py-2">Size</th>
                  <th className="py-2">Chest</th>
                  <th className="py-2">Length</th>
                  <th className="py-2">Shoulder</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-2 font-semibold">S</td><td>38"</td><td>27"</td><td>17.5"</td></tr>
                <tr><td className="py-2 font-semibold">M</td><td>40"</td><td>28"</td><td>18.0"</td></tr>
                <tr><td className="py-2 font-semibold">L</td><td>42"</td><td>29"</td><td>18.5"</td></tr>
                <tr><td className="py-2 font-semibold">XL</td><td>44"</td><td>30"</td><td>19.0"</td></tr>
                <tr><td className="py-2 font-semibold">XXL</td><td>46"</td><td>31"</td><td>19.5"</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
