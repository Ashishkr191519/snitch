import {
  MoreVertical,
  Pencil,
  Trash2,
  Eye,
  Image as ImageIcon,
} from "lucide-react";

const SellerProductCard = ({ product, onClick, onEdit, onDelete }) => {
  const image = product.images?.[0]?.url;
  const price = product.price?.amount ?? 0;
  const currency = product.price?.currency ?? "INR";

  return (
    <div
      onClick={onClick}
      className="
        group relative
        bg-white
        border border-[#e8e8e8]
        rounded-xl
        overflow-hidden
        cursor-pointer
        transition-all duration-200 ease-out
        hover:border-[#d5d5d5]
        hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)]
        hover:-translate-y-[2px]
      "
    >
      {/* ================= IMAGE ================= */}

      <div className="relative aspect-[4/3] bg-[#f3f3f3] overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={product.images?.[0]?.alt || product.title || "Product"}
            loading="lazy"
            decoding="async"
            className="
        w-full h-full
        object-contain
        p-1
        transition-transform duration-500 ease-out
        group-hover:scale-[1.025]
      "
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ImageIcon size={32} strokeWidth={1.3} className="text-gray-300" />
          </div>
        )}
      </div>

      {/* ================= PRODUCT INFO ================= */}

      <div className="px-3.5 py-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3
              className="
                text-[14px]
                font-semibold
                text-[#191c1d]
                truncate
              "
            >
              {product.title}
            </h3>

            <p className="mt-1 text-[10px] uppercase tracking-wider text-gray-400">
              {product.category || "Product"}
            </p>
          </div>

          <span className="shrink-0 text-[13px] font-bold text-[#191c1d]">
            {currency === "INR" ? "₹" : `${currency} `}
            {Number(price).toLocaleString("en-IN")}
          </span>
        </div>

        {/* Bottom info */}

        <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between">
          <span className="text-[10px] text-gray-400">
            {product.images?.length || 0} images
          </span>

          <span className="text-[10px] text-gray-400 group-hover:text-gray-700 transition-colors">
            View product →
          </span>
        </div>
      </div>
    </div>
  );
};

export default SellerProductCard;
