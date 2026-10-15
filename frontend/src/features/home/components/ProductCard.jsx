import { Heart, Image as ImageIcon } from "lucide-react";

const ProductCard = ({
  product,
  isWishlisted,
  onWishlist,
  onQuickAdd,
  onProductClick,
}) => {
  const image = product.images?.[0]?.url;
  const price = product.price?.amount ?? 0;
  const currency = product.price?.currency ?? "INR";

  return (
    <div className="group flex flex-col cursor-pointer min-w-0">
      {/* ================= PRODUCT IMAGE ================= */}

      <div
        onClick={onProductClick}
        className="relative w-full aspect-[3/4] bg-[#edeeef] overflow-hidden rounded"
      >
        {/* Product Image */}

        {image ? (
          <img
            src={image}
            alt={product.images?.[0]?.alt || product.title || "Product"}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ImageIcon size={40} strokeWidth={1} className="text-gray-300" />
          </div>
        )}

        {/* ================= BADGE ================= */}

        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          <span className="px-2 py-0.5 rounded bg-black text-white text-[10px] uppercase font-bold tracking-wider">
            NEW
          </span>
        </div>

        {/* ================= WISHLIST ================= */}

        <button
          type="button"
          aria-label="Add to wishlist"
          onClick={(e) => {
            e.stopPropagation();
            onWishlist(product._id);
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/85 hover:bg-white backdrop-blur-md flex items-center justify-center text-black transition-transform active:scale-90 shadow-sm z-10"
        >
          <Heart
            size={16}
            strokeWidth={1.8}
            fill={isWishlisted ? "currentColor" : "none"}
            className={isWishlisted ? "text-red-500" : "text-black"}
          />
        </button>

        {/* ================= QUICK SIZE ================= */}

        <div className="absolute inset-x-2 bottom-2 px-2 py-1.5 rounded bg-white/90 backdrop-blur-md border border-black/10 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10 flex items-center justify-between shadow-sm">
          <span className="text-[9px] uppercase tracking-wider text-gray-500 font-semibold pl-1">
            Quick Size
          </span>

          <div className="flex items-center gap-1">
            {["S", "M", "L", "XL"].map((size) => (
              <button
                key={size}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickAdd(product, size);
                }}
                className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-medium hover:bg-black hover:text-white transition-colors"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ================= PRODUCT INFO ================= */}

      <div className="pt-2.5 space-y-1 flex flex-col flex-1">
        {/* Category + Colors */}

        <div className="flex items-center justify-between text-gray-500">
          <span className="text-[10px] uppercase tracking-widest">
            {product.category || "CLOTHING"}
          </span>

          {/* Color dots */}

          {product.colors?.length > 0 && (
            <div className="flex gap-1 items-center">
              {product.colors.slice(0, 3).map((color, index) => (
                <span
                  key={index}
                  className="w-2 h-2 rounded-full border border-black/10"
                  style={{
                    backgroundColor: color,
                  }}
                  title={color}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Title */}

        <h3
          onClick={onProductClick}
          className="text-[14px] leading-tight font-semibold text-[#191c1d] line-clamp-1 group-hover:text-gray-500 transition-colors cursor-pointer"
        >
          {product.title}
        </h3>

        {/* Price */}

        <div className="flex items-baseline gap-2 pt-0.5">
          <span className="text-[14px] font-bold text-[#191c1d]">
            {currency === "INR" ? "₹" : `${currency} `}
            {Number(price).toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
