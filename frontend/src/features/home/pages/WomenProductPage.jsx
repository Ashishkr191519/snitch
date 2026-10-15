import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";

import { Heart, ShoppingBag, Package } from "lucide-react";

import Navbar from "../components/Navbar";
import { useAllProduct } from "../hook/useAllProduct";
import { useWishlist } from "../../wishlist/hooks/useWishlist";
import { useCart } from "../../cart/hook/useCart";

const WomenProducts = () => {
  const { getAllBuyerProducts } = useAllProduct();
  const { handleAddToWishlist, handleDeleteWishList } = useWishlist();
  const { handleAddToCart } = useCart();

  const navigate = useNavigate();

  // Redux state
  const allProducts = useSelector((state) => state.allProducts.products);

  const wishlist = useSelector((state) => state.wishlist.items);

  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recommended");
  const [loading, setLoading] = useState(true);

  const [toast, setToast] = useState("");
  const [addingProductId, setAddingProductId] = useState(null);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        await getAllBuyerProducts();
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Toast notification
  const showToast = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2800);
  };

  // Wishlist
  const toggleWishlist = async (productId) => {
    try {
      const isWishlisted = wishlist?.some((item) => {
        const id = typeof item === "object" ? item._id : item;
        return String(id) === String(productId);
      });

      if (isWishlisted) {
        const result = await handleDeleteWishList(productId);

        if (result?.success) {
          showToast("Removed from your wishlist");
        }

        return;
      }

      const result = await handleAddToWishlist(productId);

      if (result?.success) {
        showToast("Saved to your wishlist");
      }
    } catch (error) {
      console.error("Wishlist operation failed:", error);
      showToast("Unable to update wishlist");
    }
  };

  // Add to cart
  const handleQuickAdd = async (product) => {
    const availableVariant = product.variants?.find(
      (variant) => Number(variant.stock || 0) > 0,
    );

    if (!availableVariant) {
      showToast("This product is sold out");
      return;
    }

    try {
      setAddingProductId(product._id);
      await handleAddToCart({
        productId: product._id,
        variantId: availableVariant._id,
        quantity: 1,
      });
      showToast(`Added ${product.title} to your bag`);
    } catch (err) {
      showToast("Failed to add to bag. Please try again.");
    } finally {
      setAddingProductId(null);
    }
  };

  // Men products only
  const menProducts = useMemo(() => {
    return (allProducts || []).filter(
      (product) => product.category?.toLowerCase() === "women",
    );
  }, [allProducts]);

  // Category filtering and sorting
  const filteredProducts = useMemo(() => {
    let products = [...menProducts];

    /*
      Abhi backend schema mein category = "men" hai.
      Shirts, jeans, trousers jaise subcategories ke liye
      separate backend field available nahi hai.

      Isliye filhaal All Products filter functional hai.
    */

    if (activeFilter !== "all") {
      products = products.filter((product) => {
        const searchableText = [
          product.title,
          product.description,
          product.collection,
          product.displayCategory,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (activeFilter === "new") {
          return (
            new Date(product.createdAt).getTime() >
            Date.now() - 30 * 24 * 60 * 60 * 1000
          );
        }

        return searchableText.includes(activeFilter);
      });
    }

    if (sortBy === "low-to-high") {
      products.sort((a, b) => (a.price?.amount ?? 0) - (b.price?.amount ?? 0));
    } else if (sortBy === "high-to-low") {
      products.sort((a, b) => (b.price?.amount ?? 0) - (a.price?.amount ?? 0));
    } else if (sortBy === "newest") {
      products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return products;
  }, [menProducts, activeFilter, sortBy]);

  return (
    <div className="w-full min-h-screen bg-[#F9F9F9] text-[#1A1C1C] antialiased font-sans">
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
        <Navbar wishlist={wishlist} />
      </header>

      <main className="w-full pt-[88px] text-[#1A1C1C]">
        {/* Collection Header */}
        <section className="px-4 pb-6 pt-8 md:px-12 md:pt-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#5E5E5E]">
                Exhibition Edition 2026
              </span>

              <h1 className="font-serif text-3xl uppercase tracking-tight md:text-5xl">
                Women’s Collection
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-[#646464] md:text-base">
                Disciplined tailoring, architectural silhouettes, and
                contemporary everyday menswear essentials engineered for formal
                precision.
              </p>
            </div>
          </div>
        </section>

        {/* Category Filters */}
        <section className="px-4 md:px-12">
          <div className="flex gap-2 overflow-x-auto pb-3">
            {[
              { label: "All Pieces", value: "all" },
              { label: "New Arrivals", value: "new" },
              { label: "Shirts", value: "shirts" },
              { label: "T-Shirts", value: "tshirts" },
              { label: "Trousers", value: "trousers" },
              { label: "Jeans", value: "jeans" },
              { label: "Jackets", value: "jackets" },
              { label: "Accessories", value: "accessories" },
            ].map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => setActiveFilter(category.value)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs transition ${
                  activeFilter === category.value
                    ? "bg-black text-white"
                    : "bg-[#E8E8E8] text-[#333] hover:bg-black hover:text-white"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </section>

        {/* Sorting */}
        <section className="px-4 pt-3 md:px-12">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-xs text-[#646464]">
              Showing{" "}
              <span className="font-semibold text-black">
                {filteredProducts.length}
              </span>{" "}
              styles
            </p>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="border border-[#E2E2E2] bg-white px-3 py-2 text-xs outline-none"
            >
              <option value="recommended">Recommended</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </section>

        {/* Product Grid */}
        <section className="px-4 py-8 md:px-12 md:py-10">
          {loading ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4 lg:gap-6">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="aspect-[4/5] bg-[#E8E8E8]" />
                  <div className="mt-3 h-3 w-1/3 bg-[#E8E8E8]" />
                  <div className="mt-2 h-4 w-4/5 bg-[#E8E8E8]" />
                  <div className="mt-3 h-9 bg-[#E8E8E8]" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center py-20 text-center">
              <Package size={42} strokeWidth={1.3} className="text-[#646464]" />

              <h2 className="mt-4 font-serif text-2xl uppercase">
                No products found
              </h2>

              <p className="mt-2 text-sm text-[#646464]">
                There are no products available in this category.
              </p>

              <button
                onClick={() => setActiveFilter("all")}
                className="mt-5 bg-black px-6 py-3 text-xs uppercase tracking-wider text-white"
              >
                View All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {filteredProducts.map((product) => {
                const image = product.images?.[0]?.url;
                const price = product.price?.amount ?? 0;
                const currency = product.price?.currency ?? "INR";

                const outOfStock = !product.variants?.some(
                  (variant) => variant.stock > 0,
                );

                const isWishlisted = wishlist?.some((item) => {
                  const id = typeof item === "object" ? item._id : item;

                  return String(id) === String(product._id);
                });

                return (
                  <article
                    key={product._id}
                    className="group flex min-w-0 flex-col bg-white shadow-sm"
                  >
                    {/* Product Image */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#F3F3F3]">
                      <button
                        type="button"
                        onClick={() => navigate(`/home/${product._id}`)}
                        className="h-full w-full"
                        aria-label={`View ${product.title} details`}
                      >
                        {image ? (
                          <img
                            src={image}
                            alt={product.images?.[0]?.alt || product.title}
                            loading="lazy"
                            decoding="async"
                            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                              outOfStock ? "grayscale" : ""
                            }`}
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-gray-400">
                            Image unavailable
                          </div>
                        )}
                      </button>

                      {/* Wishlist */}
                      <button
                        type="button"
                        aria-label={
                          isWishlisted
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                        onClick={() => toggleWishlist(product._id)}
                        className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center bg-white/90 transition hover:bg-white"
                      >
                        <Heart
                          size={17}
                          strokeWidth={1.5}
                          className={
                            isWishlisted
                              ? "fill-red-500 text-red-500"
                              : "text-[#222] hover:text-red-500"
                          }
                        />
                      </button>

                      {outOfStock && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20">
                          <span className="bg-white px-3 py-2 text-[10px] uppercase tracking-widest">
                            Sold Out
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col justify-between gap-3 p-3 sm:p-4">
                      <button
                        type="button"
                        onClick={() => navigate(`/home/${product._id}`)}
                        className="text-left"
                      >
                        <span className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-[#646464]">
                          {product.collection || product.category}
                        </span>

                        <h2 className="line-clamp-2 text-sm font-normal leading-5 sm:text-base">
                          {product.title}
                        </h2>

                        <p className="mt-2 text-sm font-semibold">
                          {new Intl.NumberFormat("en-IN", {
                            style: "currency",
                            currency,
                            maximumFractionDigits: 0,
                          }).format(price)}
                        </p>
                      </button>

                      {/* Add to Cart */}
                      <button
                        onClick={() => navigate(`/home/${product._id}`)}
                        className="flex w-full items-center justify-center gap-2 bg-black px-4 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:bg-neutral-800 active:scale-[0.98]"
                      >
                        <ShoppingBag size={16} strokeWidth={1.8} />
                        Proceed to Buy
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Editorial Banner */}
        <section className="px-4 pb-10 md:px-12">
          <div className="flex flex-col justify-between gap-6 bg-[#E8E8E8] p-5 sm:p-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#646464]">
                Material Integrity
              </span>

              <h2 className="mt-2 font-serif text-xl uppercase sm:text-2xl">
                Engineered With Natural Fiber Compositions
              </h2>

              <p className="mt-2 text-xs leading-5 text-[#646464] sm:text-sm">
                Thoughtful fabrics, refined construction, and timeless
                essentials designed for everyday wear.
              </p>
            </div>

            <div className="flex gap-8">
              <div>
                <p className="font-serif text-3xl">48h</p>
                <span className="text-[10px] uppercase tracking-wider text-[#646464]">
                  Express Dispatch
                </span>
              </div>

              <div>
                <p className="font-serif text-3xl">14d</p>
                <span className="text-[10px] uppercase tracking-wider text-[#646464]">
                  Return Window
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-4 z-[100] max-w-sm bg-black px-5 py-4 text-sm text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
};

export default WomenProducts;
