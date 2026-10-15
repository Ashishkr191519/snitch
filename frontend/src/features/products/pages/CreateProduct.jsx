import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useProduct } from "../hooks/useProduct";
import { useNavigate } from "react-router";
import {
  FileImage,
  MoveRight,
  ShieldCheck,
  Trash,
  User,
  Layers,
  ArrowLeft,
  Eye,
  X,
  Sparkles,
} from "lucide-react";

const CreateProduct = () => {
  const { handleCreateProduct } = useProduct();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      category: "",
      price: {
        amount: "",
        currency: "INR",
      },
      size: "M",
      stock: 20,
    },
  });

  const [images, setImages] = useState([]);
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  const title = watch("title");
  const amount = watch("price.amount");
  const currency = watch("price.currency");
  const size = watch("size");
  const stock = watch("stock");

  const currencySymbols = {
    INR: "₹",
    USD: "$",
    EUR: "€",
  };

  const currencySymbol = currencySymbols[currency] || "₹";

  /* --------------------------------
       IMAGE UPLOAD
  -------------------------------- */
  const handleImageChange = (event) => {
    const files = Array.from(event.target.files);

    const newImages = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...newImages]);
  };

  const removeImage = (index) => {
    setImages((prev) => {
      const updated = [...prev];
      URL.revokeObjectURL(updated[index].preview);
      updated.splice(index, 1);
      return updated;
    });
  };

  /* --------------------------------
       SUBMIT
  -------------------------------- */
  const onSubmit = async (data) => {
    if (images.length === 0) {
      alert("Please upload at least one product image.");
      return;
    }

    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("category", data.category);

    formData.append("priceAmount", data.price.amount);
    formData.append("priceCurrency", data.price.currency);
    formData.append("priceCurrancy", data.price.currency);

    // Mandatory Initial Variant Fields
    formData.append("size", data.size);
    formData.append("stock", data.stock);

    images.forEach((image) => {
      formData.append("images", image.file);
    });

    try {
      const response = await handleCreateProduct(formData);
      console.log("Product created with mandatory variant:", response);
      setImages([]);
      reset();
      alert("Product & Initial Variant created successfully! Redirecting to Dashboard...");
      navigate("/seller/dashboard");
    } catch (error) {
      console.error("Create product error:", error);
      alert(
        error?.response?.data?.message ||
        "Something went wrong while creating product."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#191c1d] pb-28 sm:pb-16">
      {/* =====================================
          HEADER (RESPONSIVE WITH BACK BUTTON)
      ===================================== */}
      <header className="sticky top-0 z-40 w-full bg-[#f8f9fa]/95 backdrop-blur-md border-b border-gray-200 shadow-xs">
        <div className="flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
          {/* Left: Back Button + Logo */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => navigate("/seller/dashboard")}
              className="p-1.5 -ml-1 text-gray-700 hover:text-black hover:bg-gray-200/60 rounded-lg transition cursor-pointer"
              title="Back to Dashboard"
            >
              <ArrowLeft size={20} />
            </button>

            <span className="font-serif text-lg sm:text-xl font-bold tracking-widest uppercase">
              SNITCH
            </span>

            <span className="text-gray-300 hidden sm:inline">/</span>

            <nav className="hidden items-center gap-2 text-xs md:flex">
              <span className="text-gray-500 font-medium">Seller Studio</span>
              <span className="text-gray-300">›</span>
              <button
                type="button"
                onClick={() => navigate("/seller/dashboard")}
                className="text-gray-500 hover:text-black transition"
              >
                Dashboard
              </button>
              <span className="text-gray-300">›</span>
              <span className="text-black font-semibold">New Listing</span>
            </nav>
          </div>

          {/* Right: Mobile Preview Toggle + Studio Badge */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Mobile Only: Live Preview Toggle */}
            <button
              type="button"
              onClick={() => setShowMobilePreview(true)}
              className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black text-white text-xs font-semibold shadow-xs cursor-pointer active:scale-95 transition"
            >
              <Eye size={14} />
              <span>Preview</span>
            </button>

            <div className="hidden text-right sm:block">
              <p className="text-xs font-bold text-black leading-tight">Studio Store</p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
                Verified Seller
              </p>
            </div>

            <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-black text-white shrink-0 text-xs font-bold">
              <User size={16} />
            </div>
          </div>
        </div>
      </header>

      {/* =====================================
          MAIN CONTAINER
      ===================================== */}
      <main className="px-3 sm:px-6 lg:px-10 pt-4 sm:pt-8">
        <div className="mx-auto max-w-7xl">
          {/* PAGE TITLE BAR */}
          <div className="mb-6 sm:mb-8 flex flex-col justify-between gap-3 sm:gap-4 md:flex-row md:items-center">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-gray-500 font-mono">
                  Catalog Management
                </span>
                <span className="text-gray-300">•</span>
                <span className="rounded bg-black text-white px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider">
                  Mandatory Variant
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-black">
                Create New Listing
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                Each product includes an initial size & stock so customers can purchase immediately.
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-xs border border-gray-200">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white">
                <ShieldCheck size={18} />
              </div>
              <div>
                <p className="text-xs font-bold">SNITCH Official Studio</p>
                <p className="font-mono text-[10px] text-gray-500">
                  Seller verified & authorized
                </p>
              </div>
            </div>
          </div>

          {/* =====================================
              TWO COLUMN GRID (FORM + PREVIEW)
          ===================================== */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

            {/* =================================
                LEFT: PRODUCT FORM
            ================================= */}
            <form
              id="create-product-form"
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-5 sm:gap-6 lg:col-span-7"
            >
              {/* SECTION 01: BASIC DETAILS */}
              <section className="rounded-2xl bg-white p-4 sm:p-7 shadow-xs border border-gray-200">
                <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white text-[11px] font-bold">
                      01
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-black">
                      Product Details
                    </h2>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Basic Info
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Title */}
                  <div>
                    <label htmlFor="title" className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-900">
                      Product Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="title"
                      type="text"
                      placeholder="e.g. Oxford Slim Fit Cotton Shirt"
                      {...register("title", {
                        required: "Product title is required",
                        minLength: {
                          value: 3,
                          message: "Title must be at least 3 characters",
                        },
                      })}
                      className={`h-11 sm:h-12 w-full rounded-xl bg-gray-50 border border-gray-200 px-3.5 text-xs sm:text-sm font-medium outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition ${errors.title ? "border-red-500 ring-1 ring-red-500" : ""
                        }`}
                    />
                    {errors.title && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.title.message}
                      </p>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <label htmlFor="description" className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-900">
                      Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="description"
                      rows={3}
                      placeholder="Describe the fabric, style, wash care, and fit..."
                      {...register("description", {
                        required: "Product description is required",
                        minLength: {
                          value: 10,
                          message: "Description must be at least 10 characters",
                        },
                      })}
                      className={`w-full rounded-xl bg-gray-50 border border-gray-200 p-3.5 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition ${errors.description ? "border-red-500 ring-1 ring-red-500" : ""
                        }`}
                    />
                    {errors.description && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.description.message}
                      </p>
                    )}
                  </div>

                  {/* Category */}
                  <div>
                    <label htmlFor="category" className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-900">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="category"
                      {...register("category", { required: "Category is required" })}
                      className={`h-11 sm:h-12 w-full cursor-pointer rounded-xl bg-gray-50 border border-gray-200 px-3.5 text-xs sm:text-sm font-medium outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition ${errors.category ? "border-red-500 ring-1 ring-red-500" : ""
                        }`}
                    >
                      <option value="">Select Category</option>
                      <option value="Men">Men</option>
                      <option value="Women">Women</option>
                      <option value="Kids">Kids</option>
                    </select>
                    {errors.category && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.category.message}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* SECTION 02: PRODUCT MEDIA */}
              <section className="rounded-2xl bg-white p-4 sm:p-7 shadow-xs border border-gray-200">
                <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white text-[11px] font-bold">
                      02
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-black">
                      Product Photography
                    </h2>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Min 1 Image
                  </span>
                </div>

                {/* Upload Box */}
                <label
                  htmlFor="productImages"
                  className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 sm:p-8 text-center transition hover:bg-gray-100 hover:border-black"
                >
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-xs transition group-hover:scale-105">
                    <FileImage size={24} className="text-gray-600" />
                  </div>
                  <h3 className="mb-1 text-xs sm:text-sm font-bold text-black">
                    Upload Product Images
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">
                    Tap to <span className="underline font-semibold text-black">browse files</span>
                  </p>
                  <div className="text-[10px] font-mono text-gray-400">
                    PNG, JPG, WEBP accepted
                  </div>
                  <input
                    id="productImages"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    multiple
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

                {/* Uploaded Thumbnails */}
                {images.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Uploaded Shots ({images.length})
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {images.map((image, index) => (
                        <div
                          key={`${image.file.name}-${index}`}
                          className="flex items-center gap-3 rounded-xl bg-gray-50 border border-gray-200 p-2.5"
                        >
                          <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-gray-200 border border-gray-300">
                            <img
                              src={image.preview}
                              alt={`Shot ${index + 1}`}
                              className="h-full w-full object-cover"
                            />
                            {index === 0 && (
                              <span className="absolute bottom-0 left-0 right-0 bg-black text-white text-[8px] font-bold text-center uppercase tracking-wider">
                                Cover
                              </span>
                            )}
                          </div>

                          <div className="flex-1 min-w-0 text-xs">
                            <p className="truncate font-semibold text-black">
                              {image.file.name}
                            </p>
                            <p className="text-[10px] text-gray-400 mt-0.5">
                              {(image.file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer shrink-0"
                            title="Remove image"
                          >
                            <Trash size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* SECTION 03: PRICING */}
              <section className="rounded-2xl bg-white p-4 sm:p-7 shadow-xs border border-gray-200">
                <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white text-[11px] font-bold">
                      03
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-black">
                      Pricing & Currency
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="amount" className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-900">
                      Selling Price <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base font-bold text-black">
                        {currencySymbol}
                      </span>
                      <input
                        id="amount"
                        type="number"
                        min="1"
                        step="1"
                        placeholder="Enter price"
                        {...register("price.amount", {
                          required: "Selling price is required",
                          min: {
                            value: 1,
                            message: "Price must be greater than 0",
                          },
                          valueAsNumber: true,
                        })}
                        className={`h-11 sm:h-12 w-full rounded-xl bg-gray-50 border border-gray-200 pl-9 pr-3.5 text-base font-bold outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition ${errors.price?.amount ? "border-red-500 ring-1 ring-red-500" : ""
                          }`}
                      />
                    </div>
                    {errors.price?.amount && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.price.amount.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="currency" className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-900">
                      Currency
                    </label>
                    <select
                      id="currency"
                      {...register("price.currency")}
                      className="h-11 sm:h-12 w-full cursor-pointer rounded-xl bg-gray-50 border border-gray-200 px-3.5 text-xs sm:text-sm font-medium outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition"
                    >
                      <option value="INR">INR (₹ - Indian Rupee)</option>
                      <option value="USD">USD ($ - US Dollar)</option>
                      <option value="EUR">EUR (€ - Euro)</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* SECTION 04: MANDATORY INITIAL VARIANT & STOCK */}
              <section className="rounded-2xl bg-white p-4 sm:p-7 shadow-xs border-2 border-black/15">
                <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white text-[11px] font-bold">
                      04
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-black">
                      Initial Size & Inventory
                    </h2>
                  </div>
                  <span className="rounded bg-black px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                    Mandatory
                  </span>
                </div>

                <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                  Every product requires at least one size & stock so buyers can purchase instantly. More sizes (S, M, L, XL) can be added anytime.
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="size" className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-900">
                      Initial Size Option <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="size"
                      {...register("size", { required: "Initial size is required" })}
                      className={`h-11 sm:h-12 w-full cursor-pointer rounded-xl bg-gray-50 border border-gray-200 px-3.5 text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition ${errors.size ? "border-red-500 ring-1 ring-red-500" : ""
                        }`}
                    >
                      <option value="S">Small (S)</option>
                      <option value="M">Medium (M)</option>
                      <option value="L">Large (L)</option>
                      <option value="XL">Extra Large (XL)</option>
                      <option value="XXL">Double Extra Large (XXL)</option>
                      <option value="Free Size">Free Size (Standard)</option>
                    </select>
                    {errors.size && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.size.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="stock" className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-900">
                      Initial Stock Units <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="stock"
                      type="number"
                      min="1"
                      placeholder="e.g. 20"
                      {...register("stock", {
                        required: "Initial stock is required",
                        min: {
                          value: 1,
                          message: "Stock must be at least 1 unit",
                        },
                        valueAsNumber: true,
                      })}
                      className={`h-11 sm:h-12 w-full rounded-xl bg-gray-50 border border-gray-200 px-3.5 text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition ${errors.stock ? "border-red-500 ring-1 ring-red-500" : ""
                        }`}
                    />
                    {errors.stock && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.stock.message}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* DESKTOP ACTION BAR */}
              <div className="hidden sm:flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-xs border border-gray-200">
                <button
                  type="button"
                  onClick={() => navigate("/seller/dashboard")}
                  className="rounded-xl bg-gray-100 px-6 py-3 text-xs sm:text-sm font-semibold text-gray-700 transition hover:bg-gray-200 cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-black px-8 text-xs sm:text-sm font-bold text-white transition hover:bg-gray-800 disabled:opacity-50 cursor-pointer shadow-xs active:scale-98"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Publishing Listing...
                    </>
                  ) : (
                    <>
                      Publish Product with Variant
                      <MoveRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* =================================
                RIGHT: LIVE STOREFRONT PREVIEW (DESKTOP)
            ================================= */}
            <aside className="hidden lg:flex flex-col gap-6 lg:sticky lg:top-20 lg:col-span-5">
              <LivePreviewCard
                title={title}
                amount={amount}
                currencySymbol={currencySymbol}
                size={size}
                stock={stock}
                images={images}
              />
            </aside>
          </div>
        </div>
      </main>

      {/* ========================================================= */}
      {/* MOBILE STICKY BOTTOM ACTION BAR */}
      {/* ========================================================= */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 p-3 shadow-lg flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => navigate("/seller/dashboard")}
          className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 text-xs font-bold transition hover:bg-gray-200 cursor-pointer text-center"
        >
          Cancel
        </button>

        <button
          type="submit"
          form="create-product-form"
          disabled={isSubmitting}
          className="flex-[2] py-3 flex items-center justify-center gap-1.5 rounded-xl bg-black text-white text-xs font-bold transition hover:bg-gray-800 disabled:opacity-50 cursor-pointer shadow-xs active:scale-98"
        >
          {isSubmitting ? (
            <>
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              <span>Publishing...</span>
            </>
          ) : (
            <>
              <span>Publish Product</span>
              <MoveRight size={14} />
            </>
          )}
        </button>
      </div>

      {/* ========================================================= */}
      {/* MOBILE LIVE PREVIEW MODAL */}
      {/* ========================================================= */}
      {showMobilePreview && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setShowMobilePreview(false)}
          />

          {/* Modal Card */}
          <div className="relative w-full max-w-sm bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-5 z-50 animate-in slide-in-from-bottom max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <div>
                <h3 className="text-sm font-bold text-black">Customer Storefront Preview</h3>
                <p className="text-[11px] text-gray-400">Live preview of your style</p>
              </div>
              <button
                type="button"
                onClick={() => setShowMobilePreview(false)}
                className="p-1.5 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <LivePreviewCard
              title={title}
              amount={amount}
              currencySymbol={currencySymbol}
              size={size}
              stock={stock}
              images={images}
            />

            <button
              type="button"
              onClick={() => setShowMobilePreview(false)}
              className="mt-4 w-full py-2.5 bg-black text-white text-xs font-bold rounded-xl cursor-pointer"
            >
              Continue Editing
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== HELPER COMPONENT: LIVE PREVIEW CARD ====================

const LivePreviewCard = ({
  title,
  amount,
  currencySymbol,
  size,
  stock,
  images = [],
}) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-xs">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50/70">
        <div>
          <h3 className="text-xs font-bold text-gray-900">
            Live Storefront Card
          </h3>
          <p className="text-[10px] text-gray-500">
            Real-time customer view
          </p>
        </div>
        <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
          READY
        </span>
      </div>

      <div className="p-4">
        <div className="rounded-xl border border-gray-200 overflow-hidden bg-gray-50">
          <div className="relative aspect-[4/4.5] bg-gray-100 overflow-hidden">
            {images.length > 0 ? (
              <img
                src={images[0].preview}
                alt="Product preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-4">
                <FileImage size={32} />
                <span className="text-[10px] mt-2 font-medium">
                  Cover photo will appear here
                </span>
              </div>
            )}

            {images.length > 1 && (
              <span className="absolute bottom-2 right-2 bg-black/75 text-white text-[9px] font-bold px-2 py-0.5 rounded-md backdrop-blur-sm">
                +{images.length - 1} photos
              </span>
            )}
          </div>

          <div className="p-3.5 bg-white">
            <p className="text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-0.5">
              SNITCH
            </p>

            <h4 className="text-xs sm:text-sm font-bold text-gray-900 truncate">
              {title || "Untitled Product"}
            </h4>

            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
              <div>
                <p className="text-sm sm:text-base font-bold text-black">
                  {amount
                    ? `${currencySymbol}${Number(amount).toLocaleString("en-IN")}`
                    : "₹0"}
                </p>
                <p className="text-[10px] text-gray-500 mt-0.5">
                  Size: <strong className="text-black">{size || "M"}</strong> • Stock:{" "}
                  <strong className="text-black">{stock || 20}</strong>
                </p>
              </div>

              <span className="inline-flex items-center gap-1 text-[10px] bg-black text-white px-2 py-1 rounded-md font-bold">
                <Layers size={10} /> 1 Variant
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-[10px] text-gray-400 font-mono">
          <span>{images.length} image(s)</span>
          <span>Ready for instant buy</span>
        </div>
      </div>
    </div>
  );
};

export default CreateProduct;
