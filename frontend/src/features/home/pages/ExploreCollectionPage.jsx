import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router";
import {
  Sparkles,
  Flame,
  Sun,
  Layers,
  SlidersHorizontal,
  ChevronDown,
  Package,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Clock,
  Compass,
  Zap,
  Check,
  X,
  Tag,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { useAllProduct } from "../hook/useAllProduct";
import { useWishlist } from "../../wishlist/hooks/useWishlist";
import { useCart } from "../../cart/hook/useCart";

// ============================================================================
// CURATED VIBE DEFINITIONS
// ============================================================================
const VIBE_CATEGORIES = [
  {
    id: "all",
    name: "All Collections",
    shortName: "All Drops",
    icon: Sparkles,
    badge: "Master Archive",
    tagline: "Wear Your Statement — The Complete Atelier",
    season: "AUTUMN / WINTER 2026 • CAPSULE Nº 24",
    description:
      "Explore the entire catalog across every aesthetic, cut, and contemporary silhouette curated by Snitch.",
    editorialQuote:
      "Style is an unspoken language. From quiet luxury neutrals to boxy streetwear drips, define your identity.",
    accentColor: "#047857",
    accentGradient: "from-emerald-950/30 via-[#121417]/80 to-[#0b0c0e]",
    bannerImage: "/screen 3.png",
    paletteSwatches: ["#FFFFFF", "#D2C2AA", "#1E293B", "#047857"],
    styleRules: [
      "Blend structured tailoring with effortless relaxed fits.",
      "Anchor loud statement pieces with clean monochromatic tones.",
      "High-grade cotton and linen guarantee effortless day-to-night transitions.",
    ],
    sampleLook: {
      title: "The Signature Statement",
      subtitle: "Effortless versatility for anywhere the day takes you",
      pieces: ["Oversized Structured Overshirt", "Pleated Straight-Leg Chinos"],
    },
    filterKeywords: [],
  },
  {
    id: "old-money",
    name: "Old Money & Quiet Luxury",
    shortName: "Quiet Luxury",
    icon: Layers,
    badge: "Refined Atelier",
    tagline: "Understated Elegance & Pure Minimal Silhouettes",
    season: "COLLECTION Nº 01 • THE COMO EDIT",
    description:
      "Crafted from premium linens, structured knits, tailored collars, and subtle earthy palettes that whisper prestige without shouting.",
    editorialQuote:
      "True luxury never screams for attention. It lives in the weight of the fabric, the roll of the lapel, and effortless confidence.",
    accentColor: "#B59367",
    accentGradient: "from-[#2A231B] via-[#1A1612] to-[#0b0c0e]",
    bannerImage: "/screen 3.png",
    paletteSwatches: ["#FAF7F2", "#D8C7B5", "#8C7355", "#2B2620"],
    styleRules: [
      "Stick to warm tones: Ecru, toasted almond, sage, and deep espresso.",
      "Tuck open-collar knit polos into relaxed pleated trousers.",
      "Pair with textured loafers or minimalist white leather sneakers.",
    ],
    sampleLook: {
      title: "The Milanese Sundown",
      subtitle: "Bespoke linen drape paired with tailored cream pleats",
      pieces: ["Camp-Collar Linen Shirt", "Tailored Relaxed Chino", "Woven Belt"],
    },
    filterKeywords: [
      "linen",
      "shirt",
      "trouser",
      "formal",
      "polo",
      "knit",
      "blazer",
      "pant",
      "beige",
      "cream",
      "white",
      "chinos",
    ],
  },
  {
    id: "midnight-street",
    name: "Midnight Streetwear Drip",
    shortName: "Midnight Drip",
    icon: Flame,
    badge: "Nocturnal Drop",
    tagline: "Raw Nocturnal Silhouettes & Boxy Heavyweight Cuts",
    season: "COLLECTION Nº 04 • AFTERDARK UNDERGROUND",
    description:
      "Heavyweight dropped-shoulder tees, washed utility cargos, dark monochromes, and bold structural streetwear built for the after-hours.",
    editorialQuote:
      "Born in the shadows of the city. Industrial textures, deep obsidian tones, and unapologetic attitude.",
    accentColor: "#10B981",
    accentGradient: "from-emerald-950/40 via-neutral-950 to-[#0b0c0e]",
    bannerImage: "/screen 5.png",
    paletteSwatches: ["#0B0C0E", "#1F242D", "#374151", "#10B981"],
    styleRules: [
      "Opt for 240+ GSM heavyweight drop-shoulder t-shirts.",
      "Stack relaxed utility cargos over chunky street sneakers.",
      "Layer dark matte overshirts or oversized bombers for depth.",
    ],
    sampleLook: {
      title: "The Shibuya Drip",
      subtitle: "Drop-shoulder graphic cut over multi-pocket tactical cargos",
      pieces: ["Heavy Boxy Graphic Tee", "Washed Utility Cargo", "Crossbody Rig"],
    },
    filterKeywords: [
      "oversize",
      "oversized",
      "t-shirt",
      "tee",
      "cargo",
      "black",
      "dark",
      "hoodie",
      "streetwear",
      "graphic",
      "pants",
    ],
  },
  {
    id: "weekend-riviera",
    name: "Weekend Riviera & Resort",
    shortName: "Riviera Resort",
    icon: Sun,
    badge: "Coastal Escape",
    tagline: "Sun-Drenched Escapes & Carefree Breathable Cuts",
    season: "COLLECTION Nº 07 • SUNLIT HAVEN",
    description:
      "Breezy Cuban camp-collars, easy drawstring shorts, relaxed pastel textures, and light woven fabrics designed for rooftop brunches and seaside escapes.",
    editorialQuote:
      "Unwind with zero compromise on tailoring. Sunlit palettes, fluid drape, and breezy coastal air.",
    accentColor: "#F59E0B",
    accentGradient: "from-amber-950/30 via-stone-950 to-[#0b0c0e]",
    bannerImage: "/screen2.png",
    paletteSwatches: ["#FEF3C7", "#F59E0B", "#93C5FD", "#334155"],
    styleRules: [
      "Leave the top two buttons unbuttoned on relaxed Cuban collars.",
      "Embrace soft sun-washed shades like sage, terracotta, and ocean sky.",
      "Roll up trouser cuffs slightly for a carefree, laidback stance.",
    ],
    sampleLook: {
      title: "The Amalfi Coastline",
      subtitle: "Lightweight camp-collar resort print with relaxed linen shorts",
      pieces: ["Riviera Printed Resort Shirt", "Drawstring Linen Shorts"],
    },
    filterKeywords: [
      "summer",
      "casual",
      "shirt",
      "shorts",
      "cotton",
      "relaxed",
      "resort",
      "print",
      "blue",
      "light",
      "pastels",
    ],
  },
  {
    id: "minimal-studio",
    name: "Studio Minimalist",
    shortName: "Minimal Studio",
    icon: Compass,
    badge: "Pure Architecture",
    tagline: "Architectural Precision & Timeless Daily Foundations",
    season: "COLLECTION Nº 12 • ATELIER ESSENTIALS",
    description:
      "Crisp monochrome lines, pared-down basics, clean tailored hems, and timeless foundations that assemble effortlessly into modern uniform dressing.",
    editorialQuote:
      "Form follows function. Cut away the unnecessary until only pure silhouette and immaculate proportion remain.",
    accentColor: "#94A3B8",
    accentGradient: "from-slate-900/40 via-neutral-950 to-[#0b0c0e]",
    bannerImage: "/screen.png",
    paletteSwatches: ["#FFFFFF", "#CBD5E1", "#475569", "#0F172A"],
    styleRules: [
      "Stick strictly to a 2-tone palette (e.g. Crisp white top + Obsidian trousers).",
      "Ensure hems fall cleanly with zero bunching.",
      "Opt for clean matte hardware and hidden plackets.",
    ],
    sampleLook: {
      title: "The Modern Gallery Walk",
      subtitle: "Architectural heavy tee paired with tapered ankle-cut trousers",
      pieces: ["Minimalist Heavyweight Crew", "Tailored Ankle Trousers"],
    },
    filterKeywords: [
      "minimal",
      "clean",
      "classic",
      "modern",
      "plain",
      "solid",
      "regular",
      "pants",
      "white",
      "black",
    ],
  },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
const ExploreCollectionPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Data Hooks
  const { getAllBuyerProducts } = useAllProduct();
  const { handleAddToWishlist, handleDeleteWishList, handlegetWishlist } =
    useWishlist();
  const { handleAddToCart } = useCart();

  // Redux Store
  const allProducts = useSelector((state) => state.allProducts.products || []);
  const wishlist = useSelector((state) => state.wishlist.items || []);

  // Local State
  const [selectedVibeId, setSelectedVibeId] = useState(() => {
    return searchParams.get("vibe") || "all";
  });
  const [searchQuery, setSearchQuery] = useState(() => {
    return searchParams.get("search") || "";
  });
  const [sortBy, setSortBy] = useState("recommended");
  const [subCategoryFilter, setSubCategoryFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  // Mini Quiz Modal State
  const [showVibeQuiz, setShowVibeQuiz] = useState(false);
  const [quizOccasion, setQuizOccasion] = useState("");
  const [quizFit, setQuizFit] = useState("");

  // Sync vibe with URL query params
  useEffect(() => {
    const vibeFromUrl = searchParams.get("vibe");
    if (vibeFromUrl && vibeFromUrl !== selectedVibeId) {
      setSelectedVibeId(vibeFromUrl);
    }
    const searchFromUrl = searchParams.get("search");
    if (searchFromUrl !== null) {
      setSearchQuery(searchFromUrl);
    }
  }, [searchParams]);

  // Initial Fetching
  useEffect(() => {
    const init = async () => {
      try {
        await Promise.allSettled([getAllBuyerProducts(), handlegetWishlist()]);
      } catch (err) {
        console.error("ExploreCollectionPage load error:", err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  // Toast Notification
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast("");
    }, 2800);
  };

  // Change active vibe
  const handleSelectVibe = (vibeId) => {
    setSelectedVibeId(vibeId);
    setSubCategoryFilter("all");
    const newParams = new URLSearchParams(searchParams);
    if (vibeId === "all") {
      newParams.delete("vibe");
    } else {
      newParams.set("vibe", vibeId);
    }
    setSearchParams(newParams, { replace: true });
  };

  // Search handler (integrated with Navbar)
  const handleSearchChange = (val) => {
    setSearchQuery(val);
    const newParams = new URLSearchParams(searchParams);
    if (val) {
      newParams.set("search", val);
    } else {
      newParams.delete("search");
    }
    setSearchParams(newParams, { replace: true });
  };

  // Active Vibe Object
  const activeVibe = useMemo(() => {
    return (
      VIBE_CATEGORIES.find((v) => v.id === selectedVibeId) || VIBE_CATEGORIES[0]
    );
  }, [selectedVibeId]);

  // Wishlist toggle
  const toggleWishlist = async (productId) => {
    try {
      const isWishlisted = wishlist?.some((item) => {
        const id = typeof item === "object" ? item._id : item;
        return String(id) === String(productId);
      });

      if (isWishlisted) {
        const result = await handleDeleteWishList(productId);
        if (result?.success) {
          showToast("Removed from wishlist");
        }
        return;
      }

      const result = await handleAddToWishlist(productId);
      if (result?.success) {
        showToast("Saved to wishlist");
      }
    } catch (error) {
      console.error("Wishlist operation failed:", error);
      showToast("Unable to update wishlist");
    }
  };

  // Quick Add to Cart
  const handleQuickAdd = async (product, size) => {
    let variant = product.variants?.find((v) => {
      const variantSize = v.attributes?.get
        ? v.attributes.get("size")
        : v.attributes?.size;
      return (
        String(variantSize).toUpperCase() === String(size).toUpperCase() &&
        Number(v.stock || 0) > 0
      );
    });

    if (!variant) {
      variant = product.variants?.find((v) => Number(v.stock || 0) > 0);
    }

    if (!variant) {
      showToast("Selected item is sold out");
      return;
    }

    try {
      await handleAddToCart({
        productId: product._id,
        variantId: variant._id,
        quantity: 1,
      });
      showToast(`Added "${product.title}" (${size || "M"}) to bag`);
    } catch (err) {
      showToast("Failed to add to bag. Please try again.");
    }
  };

  // Filtered and Curated Products
  const curatedProducts = useMemo(() => {
    let products = [...allProducts];

    // If a specific vibe is chosen (not "all"), match by keywords or smart fallback
    if (activeVibe.id !== "all") {
      const keywords = activeVibe.filterKeywords;
      const matched = products.filter((p) => {
        const text = `${p.title || ""} ${p.description || ""} ${
          p.category || ""
        }`.toLowerCase();
        return keywords.some((kw) => text.includes(kw));
      });

      // If matched has products, use them. If catalog is small, distribute gracefully.
      if (matched.length > 0) {
        products = matched;
      } else {
        // Fallback: If no exact keyword match exists in user DB, distribute products evenly so page never looks barren
        const vibeIndex = VIBE_CATEGORIES.findIndex((v) => v.id === activeVibe.id);
        products = products.filter((_, idx) => idx % 2 === vibeIndex % 2);
      }
    }

    // Subcategory filter (e.g. Tops, Bottoms, All)
    if (subCategoryFilter === "topwear") {
      products = products.filter((p) => {
        const text = `${p.title || ""} ${p.description || ""}`.toLowerCase();
        return (
          text.includes("shirt") ||
          text.includes("tee") ||
          text.includes("polo") ||
          text.includes("top") ||
          text.includes("hoodie")
        );
      });
    } else if (subCategoryFilter === "bottomwear") {
      products = products.filter((p) => {
        const text = `${p.title || ""} ${p.description || ""}`.toLowerCase();
        return (
          text.includes("pant") ||
          text.includes("cargo") ||
          text.includes("trouser") ||
          text.includes("short") ||
          text.includes("chino")
        );
      });
    }

    // Search query filter
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      products = products.filter((p) => {
        return (
          p.title?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q)
        );
      });
    }

    // Sorting
    if (sortBy === "low-to-high") {
      products.sort((a, b) => (a.price?.amount ?? 0) - (b.price?.amount ?? 0));
    } else if (sortBy === "high-to-low") {
      products.sort((a, b) => (b.price?.amount ?? 0) - (a.price?.amount ?? 0));
    } else if (sortBy === "newest") {
      products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return products;
  }, [allProducts, activeVibe, subCategoryFilter, searchQuery, sortBy]);

  // Quiz submission logic
  const handleApplyQuiz = () => {
    let targetVibe = "old-money";
    if (quizOccasion === "club" || quizFit === "oversized") {
      targetVibe = "midnight-street";
    } else if (quizOccasion === "resort" || quizFit === "breezy") {
      targetVibe = "weekend-riviera";
    } else if (quizOccasion === "work" || quizFit === "regular") {
      targetVibe = "minimal-studio";
    } else if (quizOccasion === "dinner") {
      targetVibe = "old-money";
    }

    setShowVibeQuiz(false);
    handleSelectVibe(targetVibe);
    showToast(`Curated for your vibe: ${targetVibe.replace("-", " ").toUpperCase()}`);

    // Smooth scroll to catalog
    setTimeout(() => {
      document
        .getElementById("vibe-catalog")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  return (
    <div className="w-full min-h-screen bg-[#0E1013] text-[#F3F4F6] font-sans antialiased selection:bg-emerald-500 selection:text-black">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl bg-white/95 text-black font-semibold text-xs shadow-2xl backdrop-blur-md animate-fade-in border border-black/10">
          <CheckCircle size={17} className="text-emerald-600" />
          <span>{toast}</span>
        </div>
      )}

      {/* ===================================================== */}
      {/* 1. TOP NAVBAR (FIXED AT TOP) */}
      {/* ===================================================== */}
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Top Announcement Bar */}
        <div className="w-full bg-black text-white py-1 px-4 flex items-center justify-center border-b border-white/10">
          <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-center text-white/80">
            Complimentary Express Shipping on Orders Over ₹999 • Discover Capsule Drops
          </p>
        </div>

        {/* Main Navbar */}
        <Navbar
          wishlist={wishlist}
          searchQuery={searchQuery}
          onSearch={handleSearchChange}
        />
      </header>

      {/* Main Content with top padding so fixed header does not overlap */}
      <main className="w-full pt-[80px] md:pt-[88px]">
        {/* ===================================================== */}
        {/* 2. EDITORIAL HERO HEADER */}
        {/* ===================================================== */}
        <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-white/10 bg-gradient-to-b from-black via-[#0d0f12] to-[#0E1013]">
          {/* Ambient Glow */}
          <div
            className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full blur-[140px] pointer-events-none opacity-40 transition-colors duration-700"
            style={{ backgroundColor: activeVibe.accentColor }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
            {/* Top Label */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-md text-[11px] font-mono tracking-[0.2em] uppercase text-white/90">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>COLLECTION Nº 24 • DROP ACTIVE</span>
              </div>

              {/* 10-Second Vibe Finder Trigger */}
              <button
                type="button"
                onClick={() => setShowVibeQuiz(true)}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wide transition cursor-pointer"
              >
                <Zap size={14} className="text-emerald-400" />
                <span>Not sure what to wear? 10-Sec Vibe Matcher</span>
              </button>
            </div>

            {/* Main Title & Atelier Statement */}
            <div className="max-w-3xl">
              <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-white leading-none">
                Shop By Vibe.
              </h1>
              <p className="mt-4 text-sm sm:text-lg text-white/70 max-w-2xl leading-relaxed font-light">
                Forget traditional rows of clothes. Discover handpicked capsules
                engineered around how you feel, where you are heading, and the
                statement you make.
              </p>
            </div>

            {/* Value Stats Pills */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-[11px] font-mono uppercase tracking-widest text-white/60">
              <div className="flex items-center gap-2">
                <span className="text-white font-bold">04</span>
                <span>Curated Aesthetics</span>
              </div>
              <div className="hidden sm:block text-white/20">•</div>
              <div className="flex items-center gap-2">
                <span className="text-white font-bold">100%</span>
                <span>Limited Drops</span>
              </div>
              <div className="hidden sm:block text-white/20">•</div>
              <div className="flex items-center gap-2">
                <Truck size={14} className="text-emerald-400" />
                <span>Free Express Delivery Above ₹999</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* 3. INTERACTIVE VIBE / MOOD SELECTOR (STICKY UNDER NAVBAR) */}
        {/* ===================================================== */}
        <section className="sticky top-[80px] md:top-[88px] z-40 bg-[#0E1013]/95 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar scroll-smooth py-1">
            {VIBE_CATEGORIES.map((vibe) => {
              const Icon = vibe.icon;
              const isSelected = vibe.id === activeVibe.id;

              return (
                <button
                  key={vibe.id}
                  onClick={() => handleSelectVibe(vibe.id)}
                  className={`group relative flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 whitespace-nowrap cursor-pointer select-none ${
                    isSelected
                      ? "bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.25)] scale-[1.02]"
                      : "bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10"
                  }`}
                >
                  <Icon
                    size={15}
                    className={
                      isSelected
                        ? "text-black"
                        : "text-white/60 group-hover:text-white"
                    }
                  />
                  <span>{vibe.shortName}</span>

                  {isSelected && (
                    <span
                      className="w-1.5 h-1.5 rounded-full ml-0.5"
                      style={{ backgroundColor: vibe.accentColor }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* 4. ACTIVE VIBE EDITORIAL SPOTLIGHT */}
      {/* ===================================================== */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div
          className={`relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br ${activeVibe.accentGradient} p-6 sm:p-10 transition-all duration-700 shadow-2xl`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Editorial Story & Styling Advice */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="px-3 py-1 rounded-md text-[10px] font-mono uppercase tracking-widest font-bold"
                  style={{
                    backgroundColor: `${activeVibe.accentColor}25`,
                    color: activeVibe.accentColor,
                    border: `1px solid ${activeVibe.accentColor}40`,
                  }}
                >
                  {activeVibe.badge}
                </span>

                <span className="text-[11px] font-mono text-white/50 tracking-wider">
                  {activeVibe.season}
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold uppercase tracking-tight text-white leading-tight">
                {activeVibe.tagline}
              </h2>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed font-light">
                {activeVibe.description}
              </p>

              {/* Editorial Quote */}
              <blockquote className="border-l-2 border-white/30 pl-4 py-1 italic text-xs sm:text-sm text-white/70">
                "{activeVibe.editorialQuote}"
              </blockquote>

              {/* Palette Swatches & Style Rules */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 block mb-2">
                    Curated Palette
                  </span>
                  <div className="flex items-center gap-2">
                    {activeVibe.paletteSwatches.map((color, idx) => (
                      <span
                        key={idx}
                        className="w-5 h-5 rounded-full border border-white/20 shadow-inner"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>

                <div className="sm:border-l sm:border-white/15 sm:pl-6">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 block mb-1">
                    Featured Look Formula
                  </span>
                  <p className="text-xs font-semibold text-white/90">
                    {activeVibe.sampleLook.pieces.join(" + ")}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: High-Fashion Look Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-white/15 shadow-2xl group">
                <img
                  src={activeVibe.bannerImage}
                  alt={activeVibe.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/60 backdrop-blur-md border border-white/15">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-semibold block">
                        LOOKBOOK SPOTLIGHT
                      </span>
                      <h4 className="text-sm font-semibold text-white mt-0.5">
                        {activeVibe.sampleLook.title}
                      </h4>
                      <p className="text-[11px] text-white/70 line-clamp-1 mt-0.5">
                        {activeVibe.sampleLook.subtitle}
                      </p>
                    </div>

                    <a
                      href="#vibe-catalog"
                      className="p-2.5 rounded-full bg-white text-black hover:bg-emerald-400 hover:text-black transition cursor-pointer"
                      title="Scroll to items"
                    >
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* 5. CURATED PRODUCTS SECTION */}
      {/* ===================================================== */}
      <section
        id="vibe-catalog"
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-20 scroll-mt-28"
      >
        {/* Controls Bar: Sub-filters + Results Count + Sorting */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
          {/* Sub-Filters: All, Topwear, Bottomwear */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-xs uppercase font-mono tracking-widest text-white/50 mr-2">
              Filter:
            </span>
            {[
              { id: "all", label: "All Items" },
              { id: "topwear", label: "Tops & Shirts" },
              { id: "bottomwear", label: "Trousers & Bottoms" },
            ].map((sub) => (
              <button
                key={sub.id}
                onClick={() => setSubCategoryFilter(sub.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition cursor-pointer ${
                  subCategoryFilter === sub.id
                    ? "bg-white text-black font-semibold"
                    : "bg-white/5 text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>

          {/* Right: Count and Sort */}
          <div className="flex items-center justify-between md:justify-end gap-4">
            <div className="text-xs text-white/60 font-mono">
              Showing{" "}
              <strong className="text-white font-bold">
                {curatedProducts.length}
              </strong>{" "}
              Curated Items
            </div>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white/5 border border-white/15 text-white text-xs font-medium py-2 pl-3.5 pr-8 rounded-lg outline-none cursor-pointer hover:bg-white/10 transition"
              >
                <option value="recommended" className="bg-[#191c20] text-white">
                  Recommended Fit
                </option>
                <option value="low-to-high" className="bg-[#191c20] text-white">
                  Price: Low to High
                </option>
                <option value="high-to-low" className="bg-[#191c20] text-white">
                  Price: High to Low
                </option>
                <option value="newest" className="bg-[#191c20] text-white">
                  Newest Releases
                </option>
              </select>
              <ChevronDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-white/60"
              />
            </div>
          </div>
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="py-24 text-center">
            <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="mt-4 text-xs font-mono tracking-widest uppercase text-white/60">
              Curating Capsule Pieces...
            </p>
          </div>
        ) : curatedProducts.length === 0 ? (
          /* Empty State */
          <div className="py-24 text-center max-w-md mx-auto">
            <Package size={48} strokeWidth={1.2} className="mx-auto text-white/40" />
            <h3 className="text-xl font-semibold mt-4 text-white">
              No matching pieces found
            </h3>
            <p className="text-sm text-white/60 mt-2">
              {searchQuery
                ? `No styles match "${searchQuery}" in ${activeVibe.name}.`
                : "Try resetting your subcategory filter or explore another vibe."}
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSubCategoryFilter("all");
                handleSelectVibe("all");
              }}
              className="mt-6 px-6 py-2.5 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-emerald-400 transition cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Products Grid with Theme Consistency */
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 sm:gap-x-4 lg:gap-x-5 gap-y-8 sm:gap-y-10">
            {curatedProducts.map((product) => {
              const isWishlisted = wishlist?.some((item) => {
                const id = typeof item === "object" ? item._id : item;
                return String(id) === String(product._id);
              });

              return (
                <div key={product._id} className="relative group/card">
                  {/* Subtle Vibe Match Badge */}
                  <div className="absolute top-2 left-2 z-20 pointer-events-none">
                    <span
                      className="px-2 py-0.5 rounded text-[9px] font-mono uppercase font-bold tracking-wider backdrop-blur-md"
                      style={{
                        backgroundColor: `${activeVibe.accentColor}dd`,
                        color: "#ffffff",
                      }}
                    >
                      {activeVibe.shortName}
                    </span>
                  </div>

                  {/* Clean Product Card */}
                  <div className="bg-white rounded-lg p-2 text-black transition-transform duration-300 hover:-translate-y-1 shadow-md">
                    <ProductCard
                      product={product}
                      isWishlisted={isWishlisted}
                      onWishlist={toggleWishlist}
                      onQuickAdd={handleQuickAdd}
                      onProductClick={() => navigate(`/home/${product._id}`)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ===================================================== */}
      {/* 6. TRUST & CRAFT COMMITMENT */}
      {/* ===================================================== */}
      <section className="w-full bg-[#14171c] border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-emerald-400">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                  Atelier Standards
                </h4>
                <p className="text-xs text-white/60 mt-1">
                  100% genuine tailored textiles and precision silhouettes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-emerald-400">
                <Truck size={20} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                  Express Shipping
                </h4>
                <p className="text-xs text-white/60 mt-1">
                  Dispatched within 24h with real-time SMS & WhatsApp alerts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-emerald-400">
                <RotateCcw size={20} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                  Hassle-Free Exchange
                </h4>
                <p className="text-xs text-white/60 mt-1">
                  Doorstep fit exchange within 7 days of delivery.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-emerald-400">
                <Clock size={20} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                  Weekly Limited Drops
                </h4>
                <p className="text-xs text-white/60 mt-1">
                  Fresh capsule designs crafted in limited batches every Friday.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* 7. FOOTER */}
      {/* ===================================================== */}
      <footer className="w-full bg-[#0a0b0d] border-t border-white/10 pt-12 pb-8 text-white/60 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <span className="font-serif text-2xl font-bold tracking-widest text-white uppercase">
                SNITCH
              </span>
              <p className="mt-1 text-xs text-white/50">
                Quiet Luxury & Contemporary Menswear Atelier.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-wider font-mono">
              <button
                onClick={() => navigate("/home")}
                className="hover:text-white transition cursor-pointer"
              >
                Shop All
              </button>
              <button
                onClick={() => navigate("/home/mens")}
                className="hover:text-white transition cursor-pointer"
              >
                Men
              </button>
              <button
                onClick={() => navigate("/home/womens")}
                className="hover:text-white transition cursor-pointer"
              >
                Women
              </button>
              <button
                onClick={() => navigate("/home/kids")}
                className="hover:text-white transition cursor-pointer"
              >
                Kids
              </button>
              <button
                onClick={() => navigate("/home/wishlist")}
                className="hover:text-white transition cursor-pointer"
              >
                Wishlist
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/40">
            <span>India (INR ₹)</span>
            <span>© 2026 SNITCH Inc. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </main>

      {/* ===================================================== */}
      {/* 8. MINI 10-SEC VIBE QUIZ MODAL */}
      {/* ===================================================== */}
      {showVibeQuiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-[#14171d] border border-white/20 rounded-2xl p-6 sm:p-8 text-white shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setShowVibeQuiz(false)}
              className="absolute top-5 right-5 p-1 text-white/60 hover:text-white transition cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Quiz Header */}
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-widest">
              <Zap size={15} />
              <span>10-Second Vibe Matcher</span>
            </div>
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight mt-1">
              What are you dressing for?
            </h3>
            <p className="text-xs text-white/70 mt-1">
              Select your setting and fit preference — our algorithm will match
              your curated capsule.
            </p>

            {/* Step 1: Occasion */}
            <div className="mt-6">
              <label className="text-[11px] font-mono uppercase tracking-wider text-white/50 block mb-2.5">
                Step 1: Setting / Occasion
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: "dinner", label: "Date / Fine Dining", icon: "🍸" },
                  { id: "club", label: "Nightclub / Gig", icon: "🌃" },
                  { id: "resort", label: "Brunch / Vacation", icon: "🌴" },
                  { id: "work", label: "Studio / Everyday", icon: "💼" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setQuizOccasion(item.id)}
                    className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold tracking-wide transition cursor-pointer ${
                      quizOccasion === item.id
                        ? "bg-white text-black border-white shadow-lg"
                        : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Fit Preference */}
            <div className="mt-5">
              <label className="text-[11px] font-mono uppercase tracking-wider text-white/50 block mb-2.5">
                Step 2: Fit Silhouette
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "tailored", label: "Tailored Crisp" },
                  { id: "oversized", label: "Oversized Boxy" },
                  { id: "breezy", label: "Relaxed Breezy" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setQuizFit(item.id)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold tracking-wide text-center transition cursor-pointer ${
                      quizFit === item.id
                        ? "bg-emerald-400 text-black border-emerald-400 font-bold"
                        : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Match */}
            <button
              type="button"
              disabled={!quizOccasion || !quizFit}
              onClick={handleApplyQuiz}
              className="mt-7 w-full py-3.5 rounded-xl bg-white text-black font-bold uppercase tracking-widest text-xs transition disabled:opacity-40 disabled:cursor-not-allowed hover:bg-emerald-400 cursor-pointer shadow-xl flex items-center justify-center gap-2"
            >
              <span>Reveal My Curated Capsule</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExploreCollectionPage;
