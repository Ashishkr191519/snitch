import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useFieldArray, useForm } from "react-hook-form";
import {
  ArrowLeft,
  CloudUpload,
  Layers,
  Package,
  Plus,
  X,
  Trash2,
  Sparkles,
  Check,
  Tag,
} from "lucide-react";
import { getSellerSpecificProduct } from "../service/products.api";
import { useProduct } from "../hooks/useProduct.js";

const SellerProductDetails = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { handleAddProductVarient } = useProduct();

  // =====================================================
  // PRODUCT & VARIANTS STATE
  // =====================================================
  const [product, setProduct] = useState(null);
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Mobile view tab toggle: 'list' | 'create'
  const [mobileTab, setMobileTab] = useState("list");

  // =====================================================
  // REACT HOOK FORM
  // =====================================================
  const { register, control, handleSubmit, reset, setValue, watch, getValues } =
    useForm({
      defaultValues: {
        attributes: [
          {
            name: "Size",
            value: "L",
          },
        ],
        stock: 15,
        price: {
          amount: 0,
          currency: "INR",
        },
        images: [],
      },
    });

  // =====================================================
  // DYNAMIC ATTRIBUTES
  // =====================================================
  const {
    fields: attributeFields,
    append: appendAttribute,
    remove: removeAttribute,
  } = useFieldArray({
    control,
    name: "attributes",
  });

  const watchedImages = watch("images") || [];

  // =====================================================
  // FETCH PRODUCT & INITIALIZE
  // =====================================================
  const fetchProduct = async () => {
    try {
      setLoading(true);
      const data = await getSellerSpecificProduct(productId);
      const fetchedProduct = data?.specificSellerProduct;
      setProduct(fetchedProduct);

      const formattedVariants = formatVariants(fetchedProduct?.variants || []);
      setVariants(formattedVariants);

      // Pre-fill form price with base product price as convenient default
      if (fetchedProduct?.price?.amount) {
        setValue("price.amount", fetchedProduct.price.amount);
        setValue("price.currency", fetchedProduct.price.currency || "INR");
      }
    } catch (error) {
      console.error("Failed to fetch product:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  // =====================================================
  // FORMAT BACKEND VARIANTS
  // =====================================================
  const formatVariants = (backendVariants = []) => {
    return backendVariants.map((variant) => ({
      _id: variant._id,
      attributes: variant.attributes
        ? Object.fromEntries(
          variant.attributes instanceof Map
            ? variant.attributes.entries()
            : Object.entries(variant.attributes)
        )
        : {},
      stock: Number(variant.stock || 0),
      price: {
        amount: Number(variant.price?.amount || 0),
        currency: variant.price?.currency || "INR",
      },
      images: Array.isArray(variant.images) ? variant.images : [],
    }));
  };

  const getCurrencySymbol = (currency) => {
    switch (currency) {
      case "INR":
        return "₹";
      case "USD":
        return "$";
      case "EUR":
        return "€";
      default:
        return "₹";
    }
  };

  const getImageUrl = (image) => {
    if (!image) return "";
    if (typeof image === "object" && image.url) return image.url;
    if (image instanceof File) return URL.createObjectURL(image);
    return "";
  };

  const handleImageSelect = (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const currentImages = getValues("images") || [];
    setValue("images", [...currentImages, ...files], {
      shouldDirty: true,
    });
    event.target.value = "";
  };

  const handleRemoveImage = (index) => {
    const currentImages = getValues("images") || [];
    const updatedImages = currentImages.filter((_, imageIndex) => imageIndex !== index);
    setValue("images", updatedImages, {
      shouldDirty: true,
    });
  };

  const convertAttributesToObject = (attributeRows = []) => {
    const attributes = {};
    attributeRows.forEach((attribute) => {
      const name = attribute?.name?.trim();
      const value = attribute?.value?.trim();
      if (!name || !value) return;

      const duplicate = Object.keys(attributes).some(
        (key) => key.toLowerCase() === name.toLowerCase()
      );
      if (duplicate) return;

      attributes[name] = value;
    });
    return attributes;
  };

  const resetForm = () => {
    reset({
      attributes: [
        {
          name: "Size",
          value: "L",
        },
      ],
      stock: 15,
      price: {
        amount: product?.price?.amount || 0,
        currency: product?.price?.currency || "INR",
      },
      images: [],
    });
  };

  // Quick preset helper: 1-tap size filler on mobile
  const handleQuickSizePreset = (sizeValue) => {
    const currentAttributes = getValues("attributes") || [];
    const sizeIndex = currentAttributes.findIndex(
      (attr) => attr.name?.trim().toLowerCase() === "size"
    );

    if (sizeIndex !== -1) {
      setValue(`attributes.${sizeIndex}.value`, sizeValue);
    } else {
      appendAttribute({ name: "Size", value: sizeValue });
    }
  };

  // =====================================================
  // ADD VARIANT SUBMIT
  // =====================================================
  const onSubmit = async (formData) => {
    try {
      setSaving(true);
      const attributes = convertAttributesToObject(formData.attributes);

      if (Object.keys(attributes).length === 0) {
        alert("Please specify at least one attribute (e.g. Size: XL).");
        setSaving(false);
        return;
      }

      const variantData = {
        attributes,
        stock: Number(formData.stock || 0),
        price: {
          amount: Number(formData.price?.amount || 0),
          currency: formData.price?.currency || "INR",
        },
        images: formData.images || [],
      };

      console.log("Adding variant:", variantData);
      const updatedProduct = await handleAddProductVarient(productId, variantData);

      if (updatedProduct) {
        setProduct(updatedProduct);
        setVariants(formatVariants(updatedProduct.variants || []));
      } else {
        await fetchProduct();
      }

      resetForm();
      alert("New variant added successfully!");
      setMobileTab("list"); // Switch back to variants list on mobile
    } catch (error) {
      console.error("Failed to add variant:", error);
      alert(error?.response?.data?.message || "Failed to add variant");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa]">
        <div className="text-center space-y-2">
          <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-gray-500 font-medium">Loading product variants...</p>
        </div>
      </div>
    );
  }

  const primaryProductImage = product?.images?.[0]?.url;

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#191c1d] pb-16">
      {/* =================================================
          TOP NAVIGATION BAR (RESPONSIVE)
      ================================================= */}
      <header className="sticky top-0 left-0 w-full z-40 bg-[#f8f9fa]/95 backdrop-blur-md border-b border-gray-200 shadow-xs">
        <div className="h-14 sm:h-16 max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Left: Back Arrow + Breadcrumb */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={() => navigate("/seller/dashboard")}
              className="p-1.5 -ml-1 text-gray-700 hover:text-black hover:bg-gray-200/60 rounded-lg transition cursor-pointer"
              title="Back to Dashboard"
            >
              <ArrowLeft size={20} />
            </button>

            <div>
              <span className="font-serif text-base sm:text-lg font-bold tracking-widest uppercase">
                SNITCH
              </span>
              <span className="text-gray-300 mx-2 hidden sm:inline">/</span>
              <span className="text-xs text-gray-500 hidden sm:inline">
                Variant Studio
              </span>
            </div>
          </div>

          {/* Right: Variants Counter Badge */}
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-black text-white text-[11px] font-bold flex items-center gap-1.5">
              <Layers size={13} />
              <span>{variants.length} {variants.length === 1 ? "Variant" : "Variants"}</span>
            </span>

            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold shrink-0">
              S
            </div>
          </div>
        </div>
      </header>

      {/* =================================================
          MAIN CONTAINER
      ================================================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8 space-y-5 sm:space-y-6">

        {/* =================================================
            PRODUCT SUMMARY BANNER
        ================================================= */}
        <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-gray-200 shadow-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-14 h-16 sm:w-16 sm:h-20 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shrink-0">
              {primaryProductImage ? (
                <img
                  src={primaryProductImage}
                  alt={product?.title || "Product"}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <Package size={24} />
                </div>
              )}
            </div>

            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono">
                {product?.category || "Apparel"} Listing
              </span>
              <h1 className="text-sm sm:text-lg font-bold text-black truncate leading-tight">
                {product?.title || "Product Variants"}
              </h1>
              <p className="text-xs sm:text-sm font-bold text-black mt-0.5">
                Base Price: ₹{(product?.price?.amount || 0).toLocaleString("en-IN")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate(`/home/${productId}`)}
            className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-semibold hover:bg-gray-50 transition cursor-pointer shrink-0"
          >
            <span>View in Store ➔</span>
          </button>
        </div>

        {/* =================================================
            MOBILE SEGMENTED SWITCHER (LIST vs CREATE)
        ================================================= */}
        <div className="lg:hidden flex items-center p-1 bg-gray-200/70 rounded-xl">
          <button
            type="button"
            onClick={() => setMobileTab("list")}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer text-center ${mobileTab === "list"
                ? "bg-white text-black shadow-xs"
                : "text-gray-600 hover:text-black"
              }`}
          >
            Existing Sizes ({variants.length})
          </button>

          <button
            type="button"
            onClick={() => setMobileTab("create")}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer text-center flex items-center justify-center gap-1.5 ${mobileTab === "create"
                ? "bg-black text-white shadow-xs"
                : "text-gray-600 hover:text-black"
              }`}
          >
            <Plus size={14} />
            <span>Add New Size</span>
          </button>
        </div>

        {/* =================================================
            TWO COLUMN LAYOUT (SIDE-BY-SIDE ON DESKTOP)
        ================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* =================================================
              COLUMN 1: CREATE VARIANT FORM
          ================================================= */}
          <section
            className={`lg:col-span-5 bg-white rounded-2xl shadow-xs border border-gray-200 overflow-hidden ${mobileTab === "create" ? "block" : "hidden lg:block"
              }`}
          >
            {/* Form Header */}
            <div className="p-4 sm:p-5 border-b border-gray-100 bg-gray-50/70 flex items-center justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-black flex items-center gap-1.5">
                  <Plus size={16} />
                  <span>Configure Variant</span>
                </h2>
                <p className="text-[11px] text-gray-500">
                  Add another size, color, or custom inventory item.
                </p>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-black bg-white px-2 py-0.5 rounded border border-gray-200">
                New Size
              </span>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit(onSubmit)} className="p-4 sm:p-6 space-y-5">

              {/* 1. Attributes & Quick Size Presets */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-900">
                    Attributes (Size, Color)
                  </label>
                  <span className="text-[10px] text-gray-400">e.g. Size: XL</span>
                </div>

                {/* 1-Tap Quick Size Chips for Faster Mobile Input */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                  <span className="text-[10px] text-gray-400 font-medium shrink-0 flex items-center gap-1">
                    <Tag size={11} /> Quick:
                  </span>
                  {["S", "M", "L", "XL", "XXL", "Free Size"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleQuickSizePreset(s)}
                      className="px-2.5 py-1 rounded-md bg-gray-100 hover:bg-black hover:text-white text-gray-700 text-[11px] font-bold transition cursor-pointer shrink-0"
                    >
                      {s}
                    </button>
                  ))}
                </div>

                {/* Dynamic Attribute Rows */}
                <div className="space-y-2">
                  {attributeFields.map((field, index) => (
                    <div
                      key={field.id}
                      className="flex items-center gap-2 bg-gray-50 p-1.5 rounded-xl border border-gray-200"
                    >
                      <input
                        {...register(`attributes.${index}.name`)}
                        type="text"
                        placeholder="Attribute (e.g. Size)"
                        className="w-1/2 h-10 px-3 bg-white text-xs sm:text-sm font-semibold rounded-lg border border-gray-200 focus:outline-none focus:border-black transition"
                      />

                      <input
                        {...register(`attributes.${index}.value`)}
                        type="text"
                        placeholder="Value (e.g. XL)"
                        className="w-1/2 h-10 px-3 bg-white text-xs sm:text-sm font-semibold rounded-lg border border-gray-200 focus:outline-none focus:border-black transition"
                      />

                      <button
                        type="button"
                        onClick={() => removeAttribute(index)}
                        className="p-2 text-gray-400 hover:text-red-600 rounded-lg transition cursor-pointer shrink-0"
                        title="Remove row"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => appendAttribute({ name: "Color", value: "" })}
                  className="inline-flex items-center gap-1 text-xs font-bold text-black hover:underline cursor-pointer pt-1"
                >
                  <Plus size={14} />
                  <span>Add Another Attribute</span>
                </button>
              </div>

              {/* 2. Stock Inventory */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-900">
                  Stock Units <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("stock", {
                    valueAsNumber: true,
                    min: 0,
                    required: true,
                  })}
                  type="number"
                  min="0"
                  placeholder="e.g. 25"
                  className="w-full h-11 px-3.5 bg-gray-50 border border-gray-200 text-sm font-semibold rounded-xl focus:outline-none focus:bg-white focus:border-black transition"
                />
              </div>

              {/* 3. Price & Currency */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-900">
                  Variant Price
                </label>
                <div className="flex gap-2">
                  <input
                    {...register("price.amount", {
                      valueAsNumber: true,
                      min: 0,
                    })}
                    type="number"
                    min="0"
                    step="1"
                    placeholder="Enter price"
                    className="flex-1 min-w-0 h-11 px-3.5 bg-gray-50 border border-gray-200 text-sm font-bold rounded-xl focus:outline-none focus:bg-white focus:border-black transition"
                  />

                  <select
                    {...register("price.currency")}
                    className="w-28 h-11 px-3 bg-gray-50 border border-gray-200 text-xs sm:text-sm font-semibold rounded-xl focus:outline-none focus:bg-white focus:border-black transition cursor-pointer"
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                </div>
              </div>

              {/* 4. Optional Variant Images */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-900">
                  Variant Photos (Optional)
                </label>

                <input
                  id="variant-images"
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageSelect}
                  className="hidden"
                />

                <label
                  htmlFor="variant-images"
                  className="w-full h-20 border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-black rounded-xl flex flex-col items-center justify-center gap-1 transition cursor-pointer"
                >
                  <CloudUpload size={20} className="text-gray-500" />
                  <span className="text-xs font-bold text-black">+ Upload Variant Photos</span>
                </label>

                {watchedImages.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {watchedImages.map((image, index) => {
                      const imageUrl = getImageUrl(image);
                      return (
                        <div
                          key={`${index}-${image?.name || "img"}`}
                          className="relative w-14 h-16 rounded-lg overflow-hidden bg-gray-100 border border-gray-200 group"
                        >
                          {imageUrl && (
                            <img
                              src={imageUrl}
                              alt="preview"
                              className="w-full h-full object-cover"
                            />
                          )}
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(index)}
                            className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/80 text-white flex items-center justify-center cursor-pointer"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full h-12 bg-black text-white text-xs sm:text-sm font-bold rounded-xl hover:bg-gray-800 transition disabled:opacity-50 cursor-pointer shadow-xs active:scale-98 flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Saving Variant...</span>
                    </>
                  ) : (
                    <>
                      <Plus size={16} />
                      <span>Save Variant to Product</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>

          {/* =================================================
              COLUMN 2: EXISTING VARIANTS LIST & PREVIEW
          ================================================= */}
          <section
            className={`lg:col-span-7 space-y-4 ${mobileTab === "list" ? "block" : "hidden lg:block"
              }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-1">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-black">
                  Available Sizes & Inventory ({variants.length})
                </h2>
                <p className="text-xs text-gray-500">
                  Live variants available for customer purchase on Snitch.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMobileTab("create")}
                className="lg:hidden flex items-center gap-1 px-3 py-1.5 rounded-lg bg-black text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                <Plus size={13} />
                <span>Add Size</span>
              </button>
            </div>

            {/* Empty State */}
            {variants.length === 0 ? (
              <div className="bg-white rounded-2xl py-14 px-4 text-center border border-gray-200 shadow-xs">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
                  <Layers size={22} className="text-gray-400" />
                </div>
                <h3 className="text-base font-bold text-black">No Variants Configured</h3>
                <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto mb-4">
                  Add size and inventory stock so customers can select and purchase this product.
                </p>
                <button
                  type="button"
                  onClick={() => setMobileTab("create")}
                  className="px-4 py-2 bg-black text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Configure First Size
                </button>
              </div>
            ) : (
              /* Variants Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {variants.map((variant, index) => {
                  const primaryImg = variant.images?.[0] || product?.images?.[0];
                  const primaryUrl = getImageUrl(primaryImg);
                  const symbol = getCurrencySymbol(variant.price?.currency);
                  const isOutOfStock = variant.stock <= 0;
                  const isLowStock = variant.stock > 0 && variant.stock <= 5;

                  return (
                    <article
                      key={variant._id || `v-${index}`}
                      className="bg-white rounded-2xl p-4 border border-gray-200 shadow-xs flex flex-col justify-between space-y-3 hover:shadow-md transition"
                    >
                      {/* Top: Image & Badges */}
                      <div className="space-y-3">
                        <div className="relative w-full aspect-[4/3] rounded-xl bg-gray-100 overflow-hidden border border-gray-100">
                          {primaryUrl ? (
                            <img
                              src={primaryUrl}
                              alt="Variant"
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                              <Package size={32} />
                            </div>
                          )}

                          {/* Stock Status Badge */}
                          <div className="absolute top-2.5 left-2.5">
                            <span
                              className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${isOutOfStock
                                  ? "bg-red-500 text-white"
                                  : isLowStock
                                    ? "bg-amber-500 text-white"
                                    : "bg-black/75 text-white backdrop-blur-xs"
                                }`}
                            >
                              {isOutOfStock
                                ? "Sold Out"
                                : isLowStock
                                  ? "Low Stock"
                                  : "In Stock"}
                            </span>
                          </div>

                          <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/60 text-white text-[9px] font-bold">
                            #{index + 1}
                          </div>
                        </div>

                        {/* Attribute Pills */}
                        <div className="flex flex-wrap gap-1.5">
                          {Object.entries(variant.attributes || {}).map(([k, v]) => (
                            <span
                              key={k}
                              className="px-2.5 py-1 bg-gray-100 text-black text-xs font-bold rounded-lg border border-gray-200 flex items-center gap-1"
                            >
                              <span className="text-gray-400 font-normal uppercase text-[10px]">
                                {k}:
                              </span>
                              <span>{v}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Bottom: Price & Stock */}
                      <div className="pt-2 border-t border-gray-100 flex items-baseline justify-between">
                        <div>
                          <span className="text-base sm:text-lg font-bold text-black">
                            {symbol}
                            {Number(variant.price?.amount || 0).toLocaleString("en-IN")}
                          </span>
                          <span className="ml-1 text-[10px] text-gray-400 font-mono">
                            {variant.price?.currency || "INR"}
                          </span>
                        </div>

                        <span
                          className={`text-xs font-bold ${isOutOfStock
                              ? "text-red-600"
                              : isLowStock
                                ? "text-amber-600"
                                : "text-emerald-700"
                            }`}
                        >
                          {variant.stock} units
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default SellerProductDetails;
