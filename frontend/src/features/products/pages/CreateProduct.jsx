import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useProduct } from "../hooks/useProduct";
import { useNavigate } from "react-router";
import {
  FileImage,
  Heart,
  MoveRight,
  ShieldCheck,
  Trash,
  User,
  Wallet,
  Layers,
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
        "Something went wrong while creating product.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#191c1d]">
      {/* =====================================
                HEADER
            ===================================== */}

      <header className="fixed left-0 top-0 z-50 w-full bg-[#f8f9fa]/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="flex h-16 items-center justify-between px-6 lg:px-10">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl font-bold tracking-wide">
                SNITCH
              </span>
            </div>

            <span className="text-gray-400">/</span>

            <nav className="hidden items-center gap-2 text-sm md:flex">
              <span className="text-gray-500">Seller Studio</span>
              <span className="text-gray-400">›</span>
              <button
                type="button"
                onClick={() => navigate("/seller/dashboard")}
                className="text-gray-500 hover:text-black transition"
              >
                Dashboard
              </button>
              <span className="text-gray-400">›</span>
              <span className="text-gray-900 font-medium">Add New Product</span>
            </nav>
          </div>

          <div className="flex items-center gap-5">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-black">Studio Store</p>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">
                Verified Seller
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white">
              <User size={18} />
            </div>
          </div>
        </div>
      </header>

      {/* =====================================
                MAIN
            ===================================== */}

      <main className="px-4 pb-16 pt-24 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {/* PAGE HEADER */}
          <div className="mb-10 flex flex-col justify-between py-6 gap-5 md:flex-row md:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-500">
                  Catalog Management
                </span>
                <span className="text-gray-400">•</span>
                <span className="rounded bg-black text-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                  Mandatory Variant Workflow
                </span>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">
                Create New Listing
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Every listed product includes an initial size & stock so buyers can purchase instantly.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm border border-gray-100">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">SNITCH Official Studio</p>
                <p className="font-mono text-[10px] text-gray-500">
                  Seller verified & authorized
                </p>
              </div>
            </div>
          </div>

          {/* =====================================
                        GRID
                    ===================================== */}

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* =================================
                            LEFT FORM
                        ================================= */}

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-8 lg:col-span-7"
            >
              {/* =================================
                  01: PRODUCT DETAILS
              ================================= */}
              <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8 border border-gray-100">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-[10px] font-bold">
                      01
                    </span>
                    <h2 className="text-lg font-semibold">Product Details</h2>
                  </div>
                  <span className="hidden text-[10px] font-semibold uppercase tracking-widest text-gray-500 sm:block">
                    Basic Info
                  </span>
                </div>

                {/* TITLE */}
                <div className="space-y-4">
                  <div>
                    <label htmlFor="title" className="mb-2 block text-sm font-medium">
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
                      className={`h-12 w-full rounded-lg bg-[#f8f9fa] px-4 text-sm font-medium outline-none focus:ring-2 focus:ring-black ${errors.title ? "ring-2 ring-red-500" : ""
                        }`}
                    />
                    {errors.title && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.title.message}
                      </p>
                    )}
                  </div>

                  {/* DESCRIPTION */}
                  <div>
                    <label htmlFor="description" className="mb-2 block text-sm font-medium">
                      Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="description"
                      rows={4}
                      placeholder="Describe the fabric, style, wash care, and fit..."
                      {...register("description", {
                        required: "Product description is required",
                        minLength: {
                          value: 10,
                          message: "Description must be at least 10 characters",
                        },
                      })}
                      className={`w-full rounded-lg bg-[#f8f9fa] p-4 text-sm outline-none focus:ring-2 focus:ring-black ${errors.description ? "ring-2 ring-red-500" : ""
                        }`}
                    />
                    {errors.description && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.description.message}
                      </p>
                    )}
                  </div>

                  {/* CATEGORY */}
                  <div>
                    <label htmlFor="category" className="mb-2 block text-sm font-medium">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="category"
                      {...register("category", { required: "Category is required" })}
                      className={`h-12 w-full cursor-pointer rounded-lg bg-[#f8f9fa] px-4 text-sm font-medium outline-none focus:ring-2 focus:ring-black ${errors.category ? "ring-2 ring-red-500" : ""
                        }`}
                    >
                      <option value="">Select Category</option>
                      <option value="Men">Men</option>
                      <option value="Women">Women</option>
                      <option value="Kids">Kids</option>
                    </select>
                    {errors.category && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.category.message}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* =================================
                  02: IMAGES
              ================================= */}
              <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8 border border-gray-100">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-[10px] font-bold">
                      02
                    </span>
                    <h2 className="text-lg font-semibold">
                      Product Media & Gallery
                    </h2>
                  </div>
                </div>

                <label
                  htmlFor="productImages"
                  className="group flex cursor-pointer flex-col items-center justify-center rounded-xl bg-[#f3f4f5] p-8 text-center transition hover:bg-[#edeeef]"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm transition group-hover:scale-105">
                    <FileImage size={28} className="text-gray-600" />
                  </div>
                  <h3 className="mb-1 text-lg font-semibold">
                    Upload product photography
                  </h3>
                  <p className="mb-4 text-sm text-gray-500">
                    Click to{" "}
                    <span className="font-semibold text-black underline">
                      browse image files
                    </span>
                  </p>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                    PNG, JPG, WEBP • Min 1 image required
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

                {images.length > 0 && (
                  <div className="mt-6 flex flex-col gap-4">
                    <div className="flex justify-between text-[10px] font-semibold uppercase tracking-widest text-gray-500">
                      <span>Uploaded Shots ({images.length})</span>
                      <span>Product Images</span>
                    </div>

                    {images.map((image, index) => (
                      <div
                        key={`${image.file.name}-${index}`}
                        className="flex flex-col gap-4 rounded-xl bg-[#f3f4f5] p-4 sm:flex-row sm:items-center"
                      >
                        <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-200">
                          <img
                            src={image.preview}
                            alt={`Product shot ${index + 1}`}
                            className="h-full w-full object-cover"
                          />
                          {index === 0 && (
                            <span className="absolute left-1 top-1 rounded bg-black px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white">
                              Cover
                            </span>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <span className="truncate text-sm font-semibold block">
                            {image.file.name}
                          </span>
                          <span className="text-[10px] text-gray-500">
                            {(image.file.size / 1024 / 1024).toFixed(2)} MB
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-gray-400 transition hover:bg-red-50 hover:text-red-500 cursor-pointer"
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* =================================
                  03: PRICING
              ================================= */}
              <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8 border border-gray-100">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-[10px] font-bold">
                      03
                    </span>
                    <h2 className="text-lg font-semibold">Pricing & Currency</h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="amount" className="mb-2 block text-sm font-medium">
                      Selling Price <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold">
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
                        className={`h-12 w-full rounded-lg bg-[#f8f9fa] pl-10 pr-4 text-lg font-bold outline-none focus:ring-2 focus:ring-black ${errors.price?.amount ? "ring-2 ring-red-500" : ""
                          }`}
                      />
                    </div>
                    {errors.price?.amount && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.price.amount.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="currency" className="mb-2 block text-sm font-medium">
                      Currency
                    </label>
                    <select
                      id="currency"
                      {...register("price.currency")}
                      className="h-12 w-full cursor-pointer rounded-lg bg-[#f8f9fa] px-4 text-sm font-medium outline-none focus:ring-2 focus:ring-black"
                    >
                      <option value="INR">INR (₹ - Indian Rupee)</option>
                      <option value="USD">USD ($ - US Dollar)</option>
                      <option value="EUR">EUR (€ - Euro)</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* =================================
                  04: MANDATORY INITIAL VARIANT & STOCK
              ================================= */}
              <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8 border-2 border-black/10">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white text-[10px] font-bold">
                      04
                    </span>
                    <h2 className="text-lg font-semibold">
                      Initial Variant & Inventory
                    </h2>
                  </div>
                  <span className="rounded bg-black px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    Mandatory Variant
                  </span>
                </div>

                <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                  Every product listed on Snitch requires at least one size & stock quantity so customers can purchase it right away. You can easily add more sizes (L, XL, XXL) from the Dashboard.
                </p>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {/* SIZE */}
                  <div>
                    <label htmlFor="size" className="mb-2 block text-sm font-medium">
                      Initial Size Option <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="size"
                      {...register("size", { required: "Initial size is required" })}
                      className={`h-12 w-full cursor-pointer rounded-lg bg-[#f8f9fa] px-4 text-sm font-medium outline-none focus:ring-2 focus:ring-black ${errors.size ? "ring-2 ring-red-500" : ""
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
                      <p className="mt-2 text-xs text-red-500">
                        {errors.size.message}
                      </p>
                    )}
                  </div>

                  {/* INITIAL STOCK */}
                  <div>
                    <label htmlFor="stock" className="mb-2 block text-sm font-medium">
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
                      className={`h-12 w-full rounded-lg bg-[#f8f9fa] px-4 text-sm font-medium outline-none focus:ring-2 focus:ring-black ${errors.stock ? "ring-2 ring-red-500" : ""
                        }`}
                    />
                    {errors.stock && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.stock.message}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* =================================
                  SUBMIT ACTIONS
              ================================= */}
              <div className="flex flex-col items-center justify-between gap-4 rounded-xl bg-white p-6 shadow-sm border border-gray-100 sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate("/seller/dashboard")}
                  className="w-full rounded-lg bg-gray-100 px-6 py-3 text-sm font-medium transition hover:bg-gray-200 sm:w-auto cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-black px-8 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Publishing Listing...
                    </>
                  ) : (
                    <>
                      Publish Product with Variant
                      <MoveRight size={18} />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* =================================
                RIGHT PREVIEW COLUMN
            ================================= */}
            <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:col-span-5">
              <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm">
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50/60">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">
                      Live Customer Preview
                    </h3>
                    <p className="text-[11px] text-gray-500">
                      Real-time storefront visualization
                    </p>
                  </div>
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    LIVE
                  </span>
                </div>

                <div className="p-4">
                  <div className="rounded-xl border border-gray-100 overflow-hidden bg-gray-50">
                    <div className="relative aspect-[4/4.5] bg-gray-100 overflow-hidden">
                      {images.length > 0 ? (
                        <img
                          src={images[0].preview}
                          alt="Product preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                          <FileImage size={36} />
                          <span className="text-[11px] mt-2">
                            Product photo will appear here
                          </span>
                        </div>
                      )}

                      {images.length > 1 && (
                        <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-1 rounded-md backdrop-blur-sm">
                          +{images.length - 1} photos
                        </span>
                      )}
                    </div>

                    <div className="p-3.5 bg-white">
                      <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">
                        SNITCH
                      </p>

                      <h4 className="text-sm font-semibold text-gray-900 truncate">
                        {title || "Untitled Product"}
                      </h4>

                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
                        <div>
                          <p className="text-base font-bold text-gray-900">
                            {amount
                              ? `${currencySymbol}${Number(amount).toLocaleString("en-IN")}`
                              : "₹0"}
                          </p>
                          <p className="text-[11px] text-gray-500 mt-0.5">
                            Size: <strong className="text-black">{size || "M"}</strong> • Stock:{" "}
                            <strong className="text-black">{stock || 20} units</strong>
                          </p>
                        </div>

                        <span className="inline-flex items-center gap-1 text-[10px] bg-black text-white px-2 py-1 rounded">
                          <Layers size={11} /> 1 Variant
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[10px] text-gray-400">
                    <span>
                      {images.length} {images.length === 1 ? "image" : "images"} uploaded
                    </span>
                    <span>Ready for instant buyer checkout</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CreateProduct;
