import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useFieldArray, useForm } from "react-hook-form";

import { ArrowLeft, CloudUpload, Layers, Package, Plus, X } from "lucide-react";

import { getSellerSpecificProduct } from "../service/products.api";
import { useProduct } from "../hooks/useProduct.js";

const SellerProductDetails = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  const { handleAddProductVarient } = useProduct();

  // =====================================================
  // PRODUCT
  // =====================================================

  const [product, setProduct] = useState(null);

  const [variants, setVariants] = useState([]);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  // =====================================================
  // REACT HOOK FORM
  // =====================================================

  const { register, control, handleSubmit, reset, setValue, watch, getValues } =
    useForm({
      defaultValues: {
        attributes: [
          {
            name: "",
            value: "",
          },
        ],

        stock: 0,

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

  // =====================================================
  // WATCH IMAGES
  // =====================================================

  const watchedImages = watch("images") || [];

  // =====================================================
  // FETCH PRODUCT
  // =====================================================

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const data = await getSellerSpecificProduct(productId);

      const fetchedProduct = data?.specificSellerProduct;

      setProduct(fetchedProduct);

      const formattedVariants = formatVariants(fetchedProduct?.variants || []);

      setVariants(formattedVariants);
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
              : Object.entries(variant.attributes),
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

  // =====================================================
  // CURRENCY SYMBOL
  // =====================================================

  const getCurrencySymbol = (currency) => {
    switch (currency) {
      case "INR":
        return "₹";

      case "USD":
        return "$";

      case "EUR":
        return "€";

      default:
        return "";
    }
  };

  // =====================================================
  // IMAGE URL
  // =====================================================

  const getImageUrl = (image) => {
    if (!image) return "";

    if (typeof image === "object" && image.url) {
      return image.url;
    }

    if (image instanceof File) {
      return URL.createObjectURL(image);
    }

    return "";
  };

  // =====================================================
  // IMAGE SELECT
  // =====================================================

  const handleImageSelect = (event) => {
    const files = Array.from(event.target.files || []);

    if (!files.length) return;

    const currentImages = getValues("images") || [];

    setValue("images", [...currentImages, ...files], {
      shouldDirty: true,
    });

    event.target.value = "";
  };

  // =====================================================
  // REMOVE SELECTED IMAGE
  // =====================================================

  const handleRemoveImage = (index) => {
    const currentImages = getValues("images") || [];

    const updatedImages = currentImages.filter(
      (_, imageIndex) => imageIndex !== index,
    );

    setValue("images", updatedImages, {
      shouldDirty: true,
    });
  };

  // =====================================================
  // CONVERT ATTRIBUTES
  // =====================================================

  const convertAttributesToObject = (attributeRows = []) => {
    const attributes = {};

    attributeRows.forEach((attribute) => {
      const name = attribute?.name?.trim();

      const value = attribute?.value?.trim();

      if (!name || !value) {
        return;
      }

      const duplicate = Object.keys(attributes).some(
        (key) => key.toLowerCase() === name.toLowerCase(),
      );

      if (duplicate) {
        return;
      }

      attributes[name] = value;
    });

    return attributes;
  };

  // =====================================================
  // RESET FORM
  // =====================================================

  const resetForm = () => {
    reset({
      attributes: [
        {
          name: "",
          value: "",
        },
      ],

      stock: 0,

      price: {
        amount: 0,
        currency: "INR",
      },

      images: [],
    });
  };

  // =====================================================
  // ADD VARIANT
  // =====================================================

  const onSubmit = async (formData) => {
    try {
      setSaving(true);

      // -----------------------------------------------
      // ATTRIBUTES
      // -----------------------------------------------

      const attributes = convertAttributesToObject(formData.attributes);

      // -----------------------------------------------
      // VARIANT DATA
      // -----------------------------------------------

      const variantData = {
        attributes,

        stock: Number(formData.stock || 0),

        price: {
          amount: Number(formData.price?.amount || 0),

          currency: formData.price?.currency || "INR",
        },

        images: formData.images || [],
      };

      console.log("Variant data:", variantData);

      // -----------------------------------------------
      // ADD VARIANT
      // -----------------------------------------------

      const updatedProduct = await handleAddProductVarient(
        productId,
        variantData,
      );

      console.log("Variant added:", updatedProduct);

      // -----------------------------------------------
      // UPDATE UI
      // -----------------------------------------------

      if (updatedProduct) {
        setProduct(updatedProduct);

        setVariants(formatVariants(updatedProduct.variants || []));
      } else {
        // fallback: refetch product
        await fetchProduct();
      }

      // -----------------------------------------------
      // RESET FORM
      // -----------------------------------------------

      resetForm();
    } catch (error) {
      console.error("Failed to add variant:", error);

      alert(error?.response?.data?.message || "Failed to add variant");
    } finally {
      setSaving(false);
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa]">
        <div className="text-sm text-gray-500">Loading product...</div>
      </div>
    );
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#191c1d]">
      {/* =================================================
          HEADER
      ================================================= */}

      <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-16 max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* LEFT */}

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-9 h-9 rounded flex items-center justify-center hover:bg-gray-100 transition"
            >
              <ArrowLeft size={18} />
            </button>

            <div className="flex items-center gap-4">
              <span className="font-semibold uppercase tracking-wider text-lg">
                SNITCH
              </span>

              <div className="hidden sm:flex items-center gap-2 text-xs">
                <span className="text-gray-500">Seller Studio</span>

                <span className="text-gray-300">/</span>

                <span className="font-medium">Product Variants</span>
              </div>
            </div>
          </div>

          {/* RIGHT */}

          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-2">
              <span className="px-4 py-2 rounded bg-[#141b2b] text-white text-sm font-medium">
                Variants
              </span>

              <span className="px-4 py-2 rounded text-sm text-gray-500">
                Catalog
              </span>

              <span className="px-4 py-2 rounded text-sm text-gray-500">
                Settings
              </span>
            </nav>

            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
              <span className="text-white text-sm">S</span>
            </div>
          </div>
        </div>
      </header>

      {/* =================================================
          MAIN
      ================================================= */}

      <main className="pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto w-full px-6 py-10">
          {/* =================================================
              PAGE TITLE
          ================================================= */}

          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Product Variants
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              {product?.title || "Product"}
            </p>
          </div>

          {/* =================================================
              TWO COLUMN LAYOUT
          ================================================= */}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* =================================================
                LEFT - CREATE VARIANT
            ================================================= */}

            <section className="lg:col-span-5 bg-white rounded-xl shadow-sm overflow-hidden">
              {/* FORM HEADER */}

              <div className="flex items-center justify-between bg-gray-50/80 p-6 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold">Create Variant</h2>
                </div>
              </div>

              {/* FORM */}

              <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-7">
                {/* =================================================
                    ATTRIBUTES
                ================================================= */}

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider">
                      Attributes
                    </label>

                    <span className="text-xs text-gray-500">
                      Add custom key-value pairs.
                    </span>
                  </div>

                  {/* ATTRIBUTE ROWS */}

                  <div className="space-y-2">
                    {attributeFields.map((field, index) => (
                      <div key={field.id} className="flex items-center gap-2">
                        {/* ATTRIBUTE NAME */}

                        <input
                          {...register(`attributes.${index}.name`)}
                          type="text"
                          placeholder="Attribute Name"
                          className="flex-1 min-w-0 h-12 px-4 bg-gray-100 text-sm rounded focus:outline-none focus:bg-white focus:ring-1 focus:ring-black transition"
                        />

                        {/* ATTRIBUTE VALUE */}

                        <input
                          {...register(`attributes.${index}.value`)}
                          type="text"
                          placeholder="Value"
                          className="flex-1 min-w-0 h-12 px-4 bg-gray-100 text-sm rounded focus:outline-none focus:bg-white focus:ring-1 focus:ring-black transition"
                        />

                        {/* REMOVE */}

                        <button
                          type="button"
                          onClick={() => removeAttribute(index)}
                          className="w-10 h-12 flex-shrink-0 flex items-center justify-center text-gray-400 hover:text-red-600 transition"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* ADD ATTRIBUTE */}

                  <button
                    type="button"
                    onClick={() =>
                      appendAttribute({
                        name: "",
                        value: "",
                      })
                    }
                    className="inline-flex items-center gap-1 text-sm font-medium text-black hover:text-gray-500 transition"
                  >
                    <Plus size={17} />
                    Add Attribute
                  </button>
                </div>

                {/* =================================================
                    STOCK
                ================================================= */}

                <div className="space-y-2">
                  <label className="block text-xs font-medium uppercase tracking-wider">
                    Stock
                  </label>

                  <input
                    {...register("stock", {
                      valueAsNumber: true,
                      min: 0,
                    })}
                    type="number"
                    min="0"
                    placeholder="e.g. 25"
                    className="w-full h-12 px-4 bg-gray-100 text-sm rounded focus:outline-none focus:bg-white focus:ring-1 focus:ring-black transition"
                  />
                </div>

                {/* =================================================
                    PRICE
                ================================================= */}

                <div className="space-y-2">
                  <label className="block text-xs font-medium uppercase tracking-wider">
                    Price
                  </label>

                  <div className="flex gap-2">
                    <input
                      {...register("price.amount", {
                        valueAsNumber: true,
                        min: 0,
                      })}
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="Enter new price"
                      className="flex-1 min-w-0 h-12 px-4 bg-gray-100 text-sm rounded focus:outline-none focus:bg-white focus:ring-1 focus:ring-black transition"
                    />

                    <select
                      {...register("price.currency")}
                      className="w-32 h-12 px-4 bg-gray-100 text-sm rounded focus:outline-none focus:bg-white focus:ring-1 focus:ring-black transition cursor-pointer"
                    >
                      <option value="INR">INR (₹)</option>

                      <option value="USD">USD ($)</option>

                      <option value="EUR">EUR (€)</option>
                    </select>
                  </div>
                </div>

                {/* =================================================
                    IMAGES
                ================================================= */}

                <div className="space-y-3">
                  <label className="block text-xs font-medium uppercase tracking-wider">
                    Images
                  </label>

                  {/* FILE INPUT */}

                  <input
                    id="variant-images"
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageSelect}
                    className="hidden"
                  />

                  {/* UPLOAD BOX */}

                  <label
                    htmlFor="variant-images"
                    className="w-full h-24 bg-gray-100 hover:bg-gray-200 rounded flex flex-col items-center justify-center gap-1 transition cursor-pointer"
                  >
                    <CloudUpload size={24} className="text-gray-400" />

                    <span className="text-sm font-medium">+ Upload Images</span>

                    <span className="text-xs text-gray-400">
                      JPEG, PNG, WebP
                    </span>
                  </label>

                  {/* IMAGE PREVIEW */}

                  {watchedImages.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {watchedImages.map((image, index) => {
                        const imageUrl = getImageUrl(image);

                        return (
                          <div
                            key={`${index}-${image?.name || image?.url || "image"}`}
                            className="relative w-16 h-20 rounded overflow-hidden bg-gray-100 group"
                          >
                            {imageUrl && (
                              <img
                                src={imageUrl}
                                alt={`Variant ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                            )}

                            <button
                              type="button"
                              onClick={() => handleRemoveImage(index)}
                              className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black text-white flex items-center justify-center opacity-80 hover:opacity-100"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* =================================================
                    SUBMIT
                ================================================= */}

                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full h-12 bg-black text-white text-sm font-medium rounded hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {saving ? "Adding Variant..." : "Add Variant"}
                  </button>
                </div>
              </form>
            </section>

            {/* =================================================
                RIGHT - VARIANT PREVIEW
            ================================================= */}

            <section className="lg:col-span-7 space-y-4">
              {/* HEADING */}

              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  Variants ({variants.length})
                </h2>

                <span className="text-xs text-gray-500">Live Catalog View</span>
              </div>

              {/* =================================================
                  EMPTY STATE
              ================================================= */}

              {variants.length === 0 && (
                <div className="bg-white rounded-xl py-16 px-6 flex flex-col items-center justify-center text-center shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                    <Layers size={24} className="text-gray-400" />
                  </div>

                  <p className="text-lg font-semibold mb-1">
                    No variants created
                  </p>

                  <p className="text-sm text-gray-500 max-w-sm">
                    Use the form on the left to configure your first product
                    variant.
                  </p>
                </div>
              )}

              {/* =================================================
                  VARIANT GRID
              ================================================= */}

              {variants.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {variants.map((variant, index) => {
                    const primaryImage = variant.images?.[0];

                    const primaryImageUrl = getImageUrl(primaryImage);

                    const currencySymbol = getCurrencySymbol(
                      variant.price?.currency,
                    );

                    return (
                      <div
                        key={variant._id || `variant-${index}`}
                        className="bg-white rounded-xl p-4 shadow-sm flex flex-col justify-between"
                      >
                        {/* =================================================
                              CARD CONTENT
                          ================================================= */}

                        <div className="space-y-4">
                          {/* GALLERY */}

                          <div className="space-y-2">
                            <div className="w-full h-56 rounded bg-gray-100 overflow-hidden">
                              {primaryImageUrl ? (
                                <img
                                  src={primaryImageUrl}
                                  alt={product?.title || "Variant"}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                  <Package size={36} />
                                </div>
                              )}
                            </div>

                            {/* THUMBNAILS */}

                            {variant.images?.length > 1 && (
                              <div className="flex gap-1.5 overflow-x-auto">
                                {variant.images.map((image, imageIndex) => {
                                  const url = getImageUrl(image);

                                  return (
                                    <div
                                      key={imageIndex}
                                      className="w-12 h-14 flex-shrink-0 rounded bg-gray-100 overflow-hidden"
                                    >
                                      {url && (
                                        <img
                                          src={url}
                                          alt={`Variant image ${imageIndex + 1}`}
                                          className="w-full h-full object-cover"
                                        />
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>

                          {/* ATTRIBUTES */}

                          <div>
                            <div className="flex flex-wrap gap-1.5">
                              {Object.entries(variant.attributes || {}).map(
                                ([key, value]) => (
                                  <span
                                    key={key}
                                    className="px-2.5 py-1 bg-gray-100 text-xs rounded"
                                  >
                                    {key}:{" "}
                                    <strong className="font-semibold">
                                      {value}
                                    </strong>
                                  </span>
                                ),
                              )}
                            </div>
                          </div>

                          {/* PRICE + STOCK */}

                          <div className="flex items-center justify-between gap-2">
                            <span className="text-lg font-semibold">
                              {currencySymbol}

                              {Number(
                                variant.price?.amount || 0,
                              ).toLocaleString("en-IN")}

                              <span className="ml-1 text-xs text-gray-400 font-normal">
                                {variant.price?.currency}
                              </span>
                            </span>

                            <span className="text-sm text-gray-500">
                              Stock:{" "}
                              <span className="text-black font-medium">
                                {variant.stock} units
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* =================================================
          FOOTER
      ================================================= */}

      <footer className="bg-white py-6">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-xs text-gray-400">
          <span>© SNITCH Seller Studio. All rights reserved.</span>

          <span className="hidden sm:block">Refined Minimalist Commerce</span>
        </div>
      </footer>
    </div>
  );
};

export default SellerProductDetails;
