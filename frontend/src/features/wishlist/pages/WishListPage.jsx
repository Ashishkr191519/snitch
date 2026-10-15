import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";

import Navbar from "../../home/components/Navbar";
import { useWishlist } from "../hooks/useWishlist";

const formatPrice = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;

/* ========================================================= */
/* WISHLIST CARD */
/* ========================================================= */

const WishlistCard = ({ product, onOpen }) => {
  const mainImage = product.images?.[0]?.url;
  const hoverImage = product.images?.[1]?.url || mainImage;

  const variants = product.variants || [];
  const totalStock = variants.reduce((sum, v) => sum + (v.stock || 0), 0);
  const soldOut = variants.length > 0 && totalStock === 0;

  // Sizes that are actually in stock
  const sizes = [
    ...new Set(
      variants.filter((v) => v.stock > 0).map((v) => v.attributes?.SIZE),
    ),
  ].filter(Boolean);

  return (
    <article className="group flex flex-col">
      {/* Image */}

      <div
        onClick={onOpen}
        className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#edeeef] cursor-pointer"
      >
        <img
          src={mainImage}
          alt={product.title}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0 ${
            soldOut ? "grayscale opacity-70" : ""
          }`}
        />

        <img
          src={hoverImage}
          alt={product.title}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
            soldOut ? "grayscale opacity-70" : ""
          }`}
        />

        {/* Saved heart */}

        <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-sm">
          <Heart size={15} className="text-red-500 fill-red-500" />
        </span>

        {soldOut && (
          <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black text-white text-[11px] font-medium">
            Sold out
          </span>
        )}
      </div>

      {/* Details */}

      <div className="pt-4 flex flex-col flex-1">
        <h3
          onClick={onOpen}
          className="text-[13px] font-semibold text-[#1f1f1f] truncate cursor-pointer hover:text-emerald-700 transition-colors"
        >
          {product.title}
        </h3>

        <p className="mt-1 text-sm font-bold text-[#111111]">
          {formatPrice(product.price?.amount)}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5 min-h-[26px]">
          {sizes.map((size) => (
            <span
              key={size}
              className="px-2.5 py-0.5 rounded-md border border-gray-300 text-[11px] text-[#333333]"
            >
              {size}
            </span>
          ))}
        </div>

        <button
          type="button"
          disabled={soldOut}
          onClick={onOpen}
          className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-black text-white text-[13px] font-semibold hover:bg-emerald-700 transition-colors disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
        >
          <ShoppingBag size={16} strokeWidth={1.9} />
          {soldOut ? "Unavailable" : "Add to Cart"}
        </button>

        {!soldOut && (
          <p className="mt-2 text-center text-[11px] text-[#555555]">
            Pick your size on the next page
          </p>
        )}
      </div>
    </article>
  );
};

/* ========================================================= */
/* WISHLIST PAGE */
/* ========================================================= */

const WishlistPage = () => {
  const navigate = useNavigate();
  const { handlegetWishlist } = useWishlist();

  const wishlistIds = useSelector((state) => state.wishlist.items);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => {
      return (
        p.title?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
      );
    });
  }, [products, searchQuery]);

  useEffect(() => {
    const loadWishlist = async () => {
      const data = await handlegetWishlist();
      setProducts(data || []);
      setLoading(false);
    };

    loadWishlist();
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#f8f9fa] text-[#222222] antialiased font-sans">
      <header className="fixed top-0 left-0 right-0 z-50">
        <Navbar
          wishlist={wishlistIds}
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
        />
      </header>

      <main className="w-full pt-16">
        {/* ================= HEADER ================= */}

        <section className="w-full bg-[#f3f4f5]">
          <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 py-12 sm:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-tight leading-[0.95] text-[#111111]">
                Your
                <br />
                Wishlist
              </h1>

              <p className="mt-4 text-sm sm:text-base text-[#333333] max-w-md">
                The pieces you love, saved in one place. Pick a size and make
                them yours.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white rounded-2xl px-5 py-4 shadow-sm w-fit">
              <Heart size={22} className="text-red-500 fill-red-500" />

              <div className="leading-tight">
                <p className="text-2xl font-bold text-[#111111]">
                  {products.length}
                </p>
                <p className="text-xs text-[#555555]">
                  {products.length === 1 ? "saved piece" : "saved pieces"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTENT ================= */}

        <section id="catalog" className="w-full max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 py-10 sm:py-14">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-x-3 sm:gap-x-4 lg:gap-x-5 gap-y-10">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[4/5] rounded-2xl bg-[#e4e5e6]" />
                  <div className="h-3 w-3/4 bg-[#e4e5e6] rounded mt-4" />
                  <div className="h-3 w-1/3 bg-[#e4e5e6] rounded mt-3" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="py-20 text-center max-w-md mx-auto">
              <div className="w-16 h-16 mx-auto rounded-full bg-white shadow-sm flex items-center justify-center">
                <Heart size={26} strokeWidth={1.6} className="text-[#555555]" />
              </div>

              <h2 className="text-2xl font-semibold mt-6 text-[#1f1f1f]">
                Nothing saved yet
              </h2>

              <p className="text-sm text-[#333333] mt-2">
                Tap the heart on any piece you like and it will show up here.
              </p>

              <button
                type="button"
                onClick={() => navigate("/home")}
                className="mt-7 inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-black text-white text-sm font-semibold hover:bg-emerald-700 transition-colors"
              >
                Browse the collection
                <ArrowRight size={17} strokeWidth={2} />
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-20 text-center max-w-md mx-auto">
              <div className="w-16 h-16 mx-auto rounded-full bg-white shadow-sm flex items-center justify-center">
                <Heart size={26} strokeWidth={1.6} className="text-[#555555]" />
              </div>

              <h2 className="text-2xl font-semibold mt-6 text-[#1f1f1f]">
                No matching saved items
              </h2>

              <p className="text-sm text-[#333333] mt-2">
                No items in your wishlist match "{searchQuery}".
              </p>

              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="mt-7 inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-black text-white text-sm font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-x-3 sm:gap-x-4 lg:gap-x-5 gap-y-10">
              {filteredProducts.map((product) => (
                <WishlistCard
                  key={product._id}
                  product={product}
                  onOpen={() => navigate(`/home/${product._id}`)}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default WishlistPage;