import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router";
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

import { getSpecificProduct } from "../api/productFetchAPI";

const ProductDetails = () => {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const [openAccordion, setOpenAccordion] = useState(null);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);

        const data = await getSpecificProduct(productId);

        setProduct(data.specificProduct);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const images = useMemo(() => {
    return product?.images?.slice(0, 7) || [];
  }, [product]);

  const currentImage = images[currentIndex]?.url;

  const price = product?.price?.amount ?? 0;
  const currency = product?.price?.currency ?? "INR";

  const formatPrice = (amount) => {
    return Number(amount).toLocaleString("en-IN");
  };

  const currencySymbol = currency === "INR" ? "₹" : currency;

  const selectImage = (index) => {
    setCurrentIndex(index);
    setZoomed(false);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    setZoomed(false);
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    setZoomed(false);
  };

  const updateQuantity = (delta) => {
    setQuantity((prev) => Math.max(1, Math.min(5, prev + delta)));
  };

  const toggleAccordion = (id) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  const toggleWishlist = () => {
    setIsWishlisted((prev) => !prev);
  };

  const addToBagAction = () => {
    setAddedToBag(true);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
      setAddedToBag(false);
    }, 3200);
  };

  const buyNowAction = () => {
    addToBagAction();
    window.location.hash = "#checkout-drawer";
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f9f9f9] flex items-center justify-center">
        <span className="text-xs uppercase tracking-[0.2em]">
          Loading Product...
        </span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f9f9f9] flex items-center justify-center">
        <span className="text-xs uppercase tracking-[0.2em]">
          Product Not Found
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#f9f9f9] text-[#1a1c1c] antialiased font-sans">
      {/* HEADER */}

      <header className="fixed top-0 left-0 w-full z-50 bg-[#f9f9f9]/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-16 w-full px-4 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl uppercase tracking-widest">
                SNITCH
              </span>
            </div>

            <nav className="hidden lg:flex items-center gap-4">
              <a
                href="/home"
                className="text-[11px] uppercase tracking-[0.12em] text-[#444748] hover:text-black transition-colors"
              >
                Shop
              </a>

              <a
                href="#"
                className="text-[11px] uppercase tracking-[0.12em] text-[#444748] hover:text-black transition-colors"
              >
                Men
              </a>

              <a
                href="#"
                className="text-[11px] uppercase tracking-[0.12em] font-semibold"
              >
                Collection
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Search"
              className="w-9 h-9 flex items-center justify-center hover:text-black"
            >
              <Search size={20} strokeWidth={1.7} />
            </button>

            <button
              type="button"
              aria-label="Wishlist"
              className="w-9 h-9 flex items-center justify-center hover:text-black"
            >
              <Heart size={20} strokeWidth={1.7} />
            </button>

            <button
              type="button"
              aria-label="Cart"
              className="w-9 h-9 flex items-center justify-center relative"
            >
              <ShoppingBag size={20} strokeWidth={1.7} />

              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-black" />
            </button>

            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center ml-1">
              <User size={17} strokeWidth={1.7} className="text-white" />
            </div>
          </div>
        </div>

        {/* BREADCRUMB */}

        {/* <div className="w-full bg-[#f3f3f3] px-4 md:px-12 py-1 flex items-center gap-1 text-[#444748] text-[10px] uppercase tracking-[0.14em] overflow-x-auto whitespace-nowrap">
          <a href="#" className="hover:text-black">
            Shop
          </a>

          <span>/</span>

          <a href="#" className="hover:text-black">
            Men
          </a>

          <span>/</span>

          <a href="#" className="hover:text-black">
            Outerwear
          </a>

          <span>/</span>

          <span className="text-black font-semibold">Product</span>
        </div> */}
      </header>

      {/* MAIN */}

      <main className="w-full pt-20 bg-[#f9f9f9]">
        <div className="w-full max-w-[1720px] mx-auto px-4 md:px-12 py-2 md:py-4">
          {/* EDITORIAL BAR */}

          <div className="flex items-center justify-between pb-1 text-[#444748] text-[10px] uppercase tracking-[0.14em] border-b border-[#e8e8e8]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-black shrink-0" />

              <span className="text-black font-semibold tracking-widest whitespace-nowrap">
                SNITCH ATELIER / COUTURE EDITION
              </span>

              <span className="text-[#dadada]">|</span>

              {/* <span className="hidden md:inline whitespace-nowrap">
                EDITION 03 · PIECE REF #SNT-CASHMERE-88
              </span> */}
            </div>

            <div className="hidden sm:flex items-center gap-4 shrink-0">
              <button
                type="button"
                className="flex items-center gap-1 hover:text-black transition-colors"
                onClick={() =>
                  navigator.clipboard?.writeText(window.location.href)
                }
              >
                <Share2 size={13} strokeWidth={1.8} />
                <span>Share</span>
              </button>

              <span className="text-[#dadada]">|</span>

              <span className="text-black">Edition strictly limited</span>
            </div>
          </div>

          {/* MAIN GRID */}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 pt-2 md:pt-4 items-start">
            {/* GALLERY */}

            <section
              aria-label="Product Gallery"
              className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-2 md:gap-4 w-full"
            >
              {/* THUMBNAILS */}

              <div className="flex md:flex-col gap-1 md:gap-2 overflow-x-auto md:overflow-y-auto md:max-h-[720px] shrink-0 select-none">
                {images.map((image, index) => (
                  <button
                    key={image._id || index}
                    type="button"
                    onClick={() => selectImage(index)}
                    className={`
                      group relative w-14 h-[72px] md:w-16 md:h-20
                      shrink-0 bg-[#f3f3f3] overflow-hidden
                      transition-all duration-200 p-0.5
                      ${
                        currentIndex === index
                          ? "ring-1 ring-black opacity-100"
                          : "ring-1 ring-transparent opacity-70 hover:opacity-100"
                      }
                    `}
                  >
                    <img
                      src={image.url}
                      alt={image.alt || product.title}
                      className="w-full h-full object-cover object-top"
                    />

                    <span className="absolute bottom-1 right-1 text-[9px] bg-black/70 text-white px-1 leading-tight tracking-tighter">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </button>
                ))}
              </div>

              {/* MAIN IMAGE */}

              <div className="relative w-full aspect-[4/5] bg-white overflow-hidden group select-none shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
                {currentImage && (
                  <img
                    src={currentImage}
                    alt={images[currentIndex]?.alt || product.title}
                    className={`
                      w-full h-full object-cover object-top
                      transition-all duration-300
                      ${
                        zoomed
                          ? "scale-125 cursor-zoom-out"
                          : "scale-100 cursor-default"
                      }
                    `}
                    onClick={() => setZoomed((prev) => !prev)}
                  />
                )}

                {/* BADGES */}

                <div className="absolute top-4 left-4 flex flex-col gap-1 pointer-events-none">
                  <span className="bg-black text-white text-[10px] uppercase tracking-widest px-2.5 py-1">
                    RUNWAY ARCHIVE
                  </span>

                  <span className="bg-white/95 text-black text-[10px] uppercase tracking-wider px-2 py-0.5 backdrop-blur-sm">
                    420 GSM VIRGIN WOOL
                  </span>
                </div>

                {/* EXPAND */}

                <div className="absolute top-4 right-4">
                  <button
                    type="button"
                    aria-label="Expand image"
                    onClick={() => setZoomed((prev) => !prev)}
                    className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm text-black hover:bg-black hover:text-white flex items-center justify-center transition-colors shadow-sm"
                  >
                    <Expand size={16} strokeWidth={1.75} />
                  </button>
                </div>

                {/* BOTTOM CONTROLLER */}

                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between">
                  <div className="bg-white/90 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-wider text-black flex items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-black animate-pulse" />

                    <span>
                      FRAME {String(currentIndex + 1).padStart(2, "0")} /{" "}
                      {String(images.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 bg-white/90 backdrop-blur-md p-1">
                    <button
                      type="button"
                      aria-label="Previous view"
                      onClick={prevImage}
                      className="w-8 h-8 flex items-center justify-center hover:bg-[#eeeeee] transition-colors"
                    >
                      <ChevronLeft size={16} />
                    </button>

                    <button
                      type="button"
                      aria-label="Next view"
                      onClick={nextImage}
                      className="w-8 h-8 flex items-center justify-center hover:bg-[#eeeeee] transition-colors"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* PRODUCT INFORMATION */}

            <section
              aria-label="Product Specifications"
              className="lg:col-span-5 flex flex-col justify-start w-full"
            >
              {/* HEADER */}

              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="text-[10px] uppercase tracking-widest text-[#444748] flex items-center gap-2">
                    <span>AUTUMN / WINTER 2025</span>

                    <span className="text-[#dadada]">·</span>

                    <span className="text-black font-semibold">
                      ATELIER DROP 03
                    </span>
                  </div>

                  <h1 className="font-serif text-[28px] md:text-[40px] leading-tight tracking-tight mt-1">
                    {product.title}
                  </h1>
                </div>

                <button
                  type="button"
                  aria-label="Save to Wishlist"
                  onClick={toggleWishlist}
                  className="w-11 h-11 shrink-0 flex items-center justify-center bg-[#f3f3f3] hover:bg-[#e8e8e8] transition-colors"
                >
                  <Heart
                    size={20}
                    strokeWidth={1.6}
                    fill={isWishlisted ? "currentColor" : "none"}
                    className={
                      isWishlisted
                        ? "text-red-500 scale-110 transition-transform"
                        : "text-black"
                    }
                  />
                </button>
              </div>

              {/* RATING */}

              <div className="flex items-center gap-3 pt-1 pb-2 border-b border-[#e8e8e8]">
                <div className="flex items-center gap-1">
                  <div className="flex text-black">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star}>★</span>
                    ))}
                  </div>

                  <span className="text-[11px] font-bold ml-1">4.9</span>
                </div>

                <span className="text-[#dadada]">·</span>

                <a
                  href="#reviews"
                  className="text-[10px] text-[#444748] hover:text-black underline underline-offset-4 tracking-wider"
                >
                  128 VERIFIED ATELIER REVIEWS
                </a>

                <span className="hidden md:inline text-[#dadada]">·</span>

                {/* <span className="hidden md:inline text-[10px] text-[#444748]">
                  SELLER: SNITCH ATELIER IN-HOUSE
                </span> */}
              </div>

              {/* PRICE */}

              <div className="py-2 flex items-baseline gap-2 flex-wrap">
                <span className="font-serif text-[28px] text-black tracking-tight">
                  {currencySymbol}
                  {formatPrice(price)}
                </span>

                <span className="text-sm text-[#444748] line-through">
                  ₹18,990
                </span>

                <span className="text-[10px] bg-[#e8e8e8] px-2 py-0.5 text-black font-semibold tracking-wider">
                  21% OFF
                </span>

                <span className="text-[10px] text-[#444748] ml-auto">
                  Inclusive of all luxury import duties & taxes
                </span>
              </div>

              {/* DESCRIPTION */}

              <p className="text-sm text-[#444748] leading-relaxed mb-2">
                {product.description}
              </p>

              {/* STOCK */}

              <div className="flex items-center gap-2 py-2 px-3 bg-[#f3f3f3] w-fit mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping opacity-75" />

                <span className="text-[10px] uppercase tracking-wider text-black font-semibold">
                  In Stock · Bengaluru Atelier Dispatch Ready
                </span>
              </div>

              {/* SIZE + QUANTITY */}

              <div className="flex flex-col gap-2 pb-4 border-b border-[#e8e8e8]">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-black font-semibold">
                    Select Tailored Size
                  </span>

                  <button
                    type="button"
                    onClick={() => setShowSizeGuide(true)}
                    className="text-[10px] text-[#444748] hover:text-black underline underline-offset-4 tracking-wider uppercase"
                  >
                    Atelier Size Guide (cm / in)
                  </button>
                </div>

                {/* SIZE BUTTONS */}

                <div className="grid grid-cols-4 gap-2">
                  {["S", "M", "L", "XL"].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`
                        py-3 text-center text-[11px] uppercase
                        tracking-wider transition-colors
                        ${
                          selectedSize === size
                            ? "bg-black text-white font-semibold"
                            : "bg-[#f3f3f3] text-black hover:bg-[#e8e8e8]"
                        }
                      `}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                {/* QUANTITY */}

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[10px] uppercase tracking-wider text-black font-semibold">
                    Quantity
                  </span>

                  <div className="flex items-center bg-[#f3f3f3] text-black">
                    <button
                      type="button"
                      onClick={() => updateQuantity(-1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-[#e8e8e8]"
                    >
                      <Minus size={15} />
                    </button>

                    <span className="w-10 text-center text-[11px] font-semibold">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => updateQuantity(1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-[#e8e8e8]"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>
              </div>

              {/* CTA */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4">
                <button
                  type="button"
                  onClick={addToBagAction}
                  className="w-full h-12 bg-transparent text-black border border-black hover:bg-black hover:text-white font-medium text-[11px] uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={16} strokeWidth={1.8} />

                  <span>{addedToBag ? "ADDED TO BAG" : "ADD TO BAG"}</span>
                </button>

                <button
                  type="button"
                  onClick={buyNowAction}
                  className="w-full h-12 bg-black text-white hover:bg-neutral-800 font-medium text-[11px] uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>BUY NOW</span>

                  <ArrowRight size={16} />
                </button>
              </div>

              {/* TRUST */}

              <div className="grid grid-cols-3 gap-2 py-2 mt-2 text-center bg-white/60 text-[#444748] text-[10px] uppercase tracking-wider">
                <div className="flex items-center justify-center gap-1.5 py-1">
                  <Truck size={14} strokeWidth={1.8} />
                  <span>Express Delivery</span>
                </div>

                <div className="flex items-center justify-center gap-1.5 py-1 border-x border-[#e8e8e8]">
                  <RotateCcw size={14} strokeWidth={1.8} />
                  <span>14-Day Returns</span>
                </div>

                <div className="flex items-center justify-center gap-1.5 py-1">
                  <Lock size={14} strokeWidth={1.8} />
                  <span>Encrypted Checkout</span>
                </div>
              </div>

              {/* ACCORDIONS */}

              <div className="flex flex-col mt-2 border-t border-[#e8e8e8] select-none">
                <Accordion
                  id="acc-1"
                  title="Composition & Fabric Architecture"
                  openAccordion={openAccordion}
                  toggleAccordion={toggleAccordion}
                >
                  <p>
                    • Shell: 85% Fine Virgin Wool, 15% Mongolian Cashmere
                    (Weight: 420 GSM).
                  </p>
                  <p>
                    • Lining: 100% Breathable Silk Cupro in jet-black monogram
                    jacquard.
                  </p>
                  <p>
                    • Hardware: Natural carved buffalo horn buttons with
                    hand-anchored stay knots.
                  </p>
                  <p>
                    • Canvas: Half-canvassed construction offering natural drape
                    and organic mold to body shape over time.
                  </p>
                </Accordion>

                <Accordion
                  id="acc-2"
                  title="Fit & Silhouette Matrix"
                  openAccordion={openAccordion}
                  toggleAccordion={toggleAccordion}
                >
                  <p>
                    • Architectural relaxed fit with dropped seams and unpadded
                    soft shoulder contours.
                  </p>
                  <p>
                    • Model is 6'1" (185 cm) wearing size M (40R) with chest 38
                    inches.
                  </p>
                  <p>
                    • Engineered to be layered comfortably over heavy knitwear
                    or tailored suit blazers.
                  </p>
                </Accordion>

                <Accordion
                  id="acc-3"
                  title="Care & Longevity Protocol"
                  openAccordion={openAccordion}
                  toggleAccordion={toggleAccordion}
                >
                  <p>
                    • Specialist green dry clean only. Do not immerse in water.
                  </p>
                  <p>
                    • Use wide wooden cedar coat hanger provided in packaging to
                    preserve shoulder geometry.
                  </p>
                  <p>
                    • Steam gently from reverse side; avoid direct iron contact
                    with cashmere surface pile.
                  </p>
                </Accordion>

                <Accordion
                  id="acc-4"
                  title="Complimentary Packaging & Dispatch"
                  openAccordion={openAccordion}
                  toggleAccordion={toggleAccordion}
                >
                  <p>
                    • Dispatched in reinforced bespoke matte black gift boxes
                    with cotton canvas garment bag.
                  </p>
                  <p>
                    • 48-hour priority courier delivery via BlueDart Apex across
                    Tier-1 metros.
                  </p>
                  <p>
                    • Contact concierge@snitch.co.in for tailor adjustments or
                    personalized monogramming.
                  </p>
                </Accordion>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* SIZE GUIDE MODAL */}

      {showSizeGuide && (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full p-8 shadow-2xl relative border border-[#e8e8e8]">
            <div className="flex items-center justify-between pb-4 border-b border-[#e8e8e8]">
              <h3 className="font-serif text-xl uppercase tracking-wider">
                Atelier Tailoring Guide
              </h3>

              <button
                type="button"
                onClick={() => setShowSizeGuide(false)}
                className="p-1 hover:text-[#444748]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="py-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#e8e8e8] text-[#444748] text-[10px]">
                    <th className="py-2">SIZE</th>
                    <th className="py-2">CHEST (IN)</th>
                    <th className="py-2">SHOULDER</th>
                    <th className="py-2">LENGTH</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#e8e8e8]/40">
                  <tr>
                    <td className="py-2 font-semibold">S</td>
                    <td>38 - 40</td>
                    <td>18.2 in</td>
                    <td>41.5 in</td>
                  </tr>

                  <tr className="bg-[#f3f3f3]/50">
                    <td className="py-2 font-semibold">M</td>
                    <td>40 - 42</td>
                    <td>18.8 in</td>
                    <td>42.5 in</td>
                  </tr>

                  <tr>
                    <td className="py-2 font-semibold">L</td>
                    <td>42 - 44</td>
                    <td>19.4 in</td>
                    <td>43.5 in</td>
                  </tr>

                  <tr>
                    <td className="py-2 font-semibold">XL</td>
                    <td>44 - 46</td>
                    <td>20.0 in</td>
                    <td>44.0 in</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs text-[#444748] mb-4">
              Need bespoke sizing? Our Bangalore flagships offer customized arm
              length tailoring at zero surcharge.
            </p>

            <button
              type="button"
              onClick={() => setShowSizeGuide(false)}
              className="w-full py-3 bg-black text-white text-[11px] uppercase tracking-wider"
            >
              Return to Garment
            </button>
          </div>
        </div>
      )}

      {/* TOAST */}

      <div
        className={`
          fixed bottom-6 right-6 z-[70]
          bg-black text-white px-5 py-3
          text-[11px] uppercase tracking-widest
          transition-all duration-300
          flex items-center gap-3 shadow-lg
          ${
            showToast
              ? "translate-y-0 opacity-100"
              : "translate-y-20 opacity-0 pointer-events-none"
          }
        `}
      >
        <Check size={16} strokeWidth={2.5} />

        <span>{product.title} Added To Atelier Bag</span>
      </div>

      {/* FOOTER */}

      <footer className="w-full bg-white mt-16 shadow-[0_-1px_6px_rgba(0,0,0,0.02)]">
        <div className="w-full px-4 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif text-xl uppercase tracking-widest">
              SNITCH
            </span>

            <span className="text-[10px] uppercase text-[#444748] pl-2">
              Atelier Minimaliste
            </span>
          </div>

          <div className="flex items-center gap-8 flex-wrap justify-center">
            <a
              href="#"
              className="text-[10px] uppercase tracking-wider text-[#444748] hover:text-black"
            >
              Client Service
            </a>

            <a
              href="#"
              className="text-[10px] uppercase tracking-wider text-[#444748] hover:text-black"
            >
              Shipping & Returns
            </a>

            <a
              href="#"
              className="text-[10px] uppercase tracking-wider text-[#444748] hover:text-black"
            >
              Editorial
            </a>

            <a
              href="#"
              className="text-[10px] uppercase tracking-wider text-[#444748] hover:text-black"
            >
              Legal
            </a>
          </div>

          <div className="text-[10px] uppercase tracking-wider text-[#444748]">
            © 2025 SNITCH. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

const Accordion = ({ id, title, openAccordion, toggleAccordion, children }) => {
  const isOpen = openAccordion === id;

  return (
    <div className="border-b border-[#e8e8e8]">
      <button
        type="button"
        onClick={() => toggleAccordion(id)}
        className="w-full py-3.5 flex items-center justify-between text-left text-[10px] uppercase tracking-wider text-black hover:text-[#444748] transition-colors"
      >
        <span className="font-semibold">{title}</span>

        <ChevronDown
          size={16}
          strokeWidth={1.8}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="pb-4 text-[#444748] text-xs leading-relaxed space-y-2">
          {children}
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
