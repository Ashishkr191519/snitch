import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useProduct } from "../hooks/useProduct";
import {
  FileImage,
  Heart,
  MoveRight,
  ShieldCheck,
  Trash,
  User,
  Wallet,
} from "lucide-react";

const CreateProduct = () => {
  const { handleCreateProduct } = useProduct();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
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
    },
  });

  const [images, setImages] = useState([]);

  const title = watch("title");
  const description = watch("description");
  const amount = watch("price.amount");
  const currency = watch("price.currency");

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

  //   const updateImageAlt = (index, value) => {
  //     setImages((prev) =>
  //       prev.map((image, i) =>
  //         i === index
  //           ? {
  //               ...image,
  //               alt: value,
  //             }
  //           : image,
  //       ),
  //     );
  //   };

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

    images.forEach((image) => {
      formData.append("images", image.file);
    });

    try {
      const product = await handleCreateProduct(formData);

      console.log("Product created:", product);
      setImages([]);
      reset();
      alert("Product created successfully!");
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

              <span className="text-gray-500">Products</span>

              <span className="text-gray-400">›</span>

              <span className="text-gray-900">Add New Product</span>
            </nav>
          </div>

          <div className="flex items-center gap-5">
            {/* <button
              type="button"
              className="hidden rounded bg-gray-100 px-4 py-2 text-sm text-gray-600 transition hover:bg-gray-200 sm:block"
            >
              Save as Draft
            </button> */}

            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-black">Studio Store</p>

              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">
                Verified Seller
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white">
              <span className="material-symbols-outlined text-[18px]">
                <User />
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}

        <div className="hidden bg-white shadow-[0_1px_4px_rgba(0,0,0,0.02)] md:block">
          <nav className="flex gap-8 px-6 lg:px-10">
            {[
              "Products",
              "Orders",
              "Analytics",
              "Inventory",
              "Store Settings",
            ].map((item, index) => (
              <button
                key={item}
                type="button"
                className={`py-4 text-sm transition ${
                  index === 0
                    ? "border-b-2 border-black font-medium text-black"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* =====================================
                MAIN
            ===================================== */}

      <main className="px-4 pb-16 pt-28 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {/* PAGE HEADER */}

          <div className="mb-10 flex flex-col justify-between py-10 gap-5 md:flex-row md:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-500">
                  Catalog Management
                </span>

                <span className="text-gray-400">•</span>

                <span className="rounded bg-gray-200 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-600">
                  Draft • Unpublished
                </span>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">
                Create New Listing
              </h1>
            </div>

            {/* Seller */}

            <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                <span className="material-symbols-outlined text-[20px]">
                  <ShieldCheck />
                </span>
              </div>

              <div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-semibold">
                    SNITCH Official Studio
                  </span>

                  {/* <span className="material-symbols-outlined text-[15px]">
                    check_circle
                  </span> */}
                </div>

                <p className="font-mono text-[10px] text-gray-500">
                  Seller assigned automatically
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
                                PRODUCT DETAILS
                            ================================= */}

              <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-[10px] font-bold">
                      01
                    </span>

                    <h2 className="text-lg font-semibold">Product Details</h2>
                  </div>

                  <span className="hidden text-[10px] font-semibold uppercase tracking-widest text-gray-500 sm:block">
                    MongoDB Core Fields
                  </span>
                </div>

                {/* TITLE */}

                <div className="mb-6">
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="title" className="text-sm font-medium">
                      Product Title
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <span className="text-[10px] text-gray-500">
                      {title?.length || 0} / 120
                    </span>
                  </div>

                  <input
                    id="title"
                    type="text"
                    maxLength={120}
                    placeholder="Enter product title"
                    {...register("title", {
                      required: "Product title is required",
                      maxLength: {
                        value: 120,
                        message: "Title cannot exceed 120 characters",
                      },
                    })}
                    className={`h-12 w-full rounded-lg bg-[#f8f9fa] px-4 text-sm outline-none transition focus:ring-2 focus:ring-black ${
                      errors.title ? "ring-2 ring-red-500" : ""
                    }`}
                  />

                  {errors.title && (
                    <p className="mt-2 text-xs text-red-500">
                      {errors.title.message}
                    </p>
                  )}

                  <p className="mt-2 text-xs text-gray-500">
                    A clear and concise product title.
                  </p>
                </div>

                {/* DESCRIPTION */}

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="description"
                      className="text-sm font-medium"
                    >
                      Product Description
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <span className="text-[10px] uppercase tracking-wider text-gray-500">
                      String
                    </span>
                  </div>

                  <textarea
                    id="description"
                    rows={6}
                    placeholder="Describe your product in detail..."
                    {...register("description", {
                      required: "Product description is required",
                    })}
                    className={`w-full resize-y rounded-lg bg-[#f8f9fa] p-4 text-sm outline-none transition focus:ring-2 focus:ring-black ${
                      errors.description ? "ring-2 ring-red-500" : ""
                    }`}
                  />

                  {errors.description && (
                    <p className="mt-2 text-xs text-red-500">
                      {errors.description.message}
                    </p>
                  )}
                </div>

                {/* CATEGORY */}
                <div className="mt-6">
                  <label
                    htmlFor="category"
                    className="mb-2 block text-sm font-medium"
                  >
                    Product Category
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <select
                    id="category"
                    {...register("category", {
                      required: "Please select a product category",
                    })}
                    className={`h-12 w-full cursor-pointer rounded-lg bg-[#f8f9fa] px-4 text-sm outline-none transition focus:ring-2 focus:ring-black ${
                      errors.category ? "ring-2 ring-red-500" : ""
                    }`}
                  >
                    <option value="" disabled>
                      Select a category
                    </option>
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Kids">Kids</option>
                  </select>

                  {errors.category && (
                    <p className="mt-2 text-xs text-red-500">
                      {errors.category.message}
                    </p>
                  )}

                  <p className="mt-2 text-xs text-gray-500">
                    Select the category that best matches your product.
                  </p>
                </div>
              </section>

              {/* =================================
                                IMAGES
                            ================================= */}

              <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-[10px] font-bold">
                      02
                    </span>

                    <h2 className="text-lg font-semibold">
                      Product Media & Gallery
                    </h2>
                  </div>

                  {/* <span className="hidden font-mono text-[10px] text-gray-500 sm:block">
                    images: [{"{"} url, alt {"}"}]
                  </span> */}
                </div>

                {/* DROPZONE */}

                <label
                  htmlFor="productImages"
                  className="group flex cursor-pointer flex-col items-center justify-center rounded-xl bg-[#f3f4f5] p-8 text-center transition hover:bg-[#edeeef]"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm transition group-hover:scale-105">
                    <span className="material-symbols-outlined text-[28px]">
                      <FileImage />
                    </span>
                  </div>

                  <h3 className="mb-1 text-lg font-semibold">
                    Drop product photography here
                  </h3>

                  <p className="mb-4 text-sm text-gray-500">
                    or{" "}
                    <span className="font-semibold text-black underline">
                      browse files
                    </span>
                  </p>

                  <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                    PNG, JPG, WEBP • Up to 10MB per asset • Min 1 Required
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

                {/* IMAGE LIST */}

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
                        {/* Preview */}

                        <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-200">
                          <img
                            src={image.preview}
                            alt={`Product image ${index + 1}`}
                            className="h-full w-full object-cover"
                          />

                          {index === 0 && (
                            <span className="absolute left-1 top-1 rounded bg-black px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                              Cover
                            </span>
                          )}
                        </div>

                        {/* Details */}

                        <div className="flex-1">
                          <div className="mb-2 flex flex-col justify-between gap-1 sm:flex-row">
                            <span className="truncate text-sm font-semibold">
                              {image.file.name}
                            </span>

                            <span className="text-[10px] text-gray-500">
                              {(image.file.size / 1024 / 1024).toFixed(2)} MB
                            </span>
                          </div>

                          {/* <input
                            type="text"
                            value={image.alt}
                            onChange={(e) =>
                              updateImageAlt(index, e.target.value)
                            }
                            placeholder="Image Alt Text - Optional"
                            className="h-9 w-full rounded bg-white px-3 text-xs outline-none focus:ring-1 focus:ring-black"
                          /> */}
                        </div>

                        {/* Delete */}

                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            <Trash />
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {images.length === 0 && (
                  <p className="mt-3 text-xs text-gray-500">
                    At least one product image is required.
                  </p>
                )}
              </section>

              {/* =================================
                                PRICING
                            ================================= */}

              <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-[10px] font-bold">
                      03
                    </span>

                    <h2 className="text-lg font-semibold">
                      Pricing & Currency
                    </h2>
                  </div>

                  <span className="hidden font-mono text-[10px] text-gray-500 sm:block">
                    price: {"{"} amount, currency {"}"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {/* AMOUNT */}

                  <div>
                    <label
                      htmlFor="amount"
                      className="mb-2 block text-sm font-medium"
                    >
                      Selling Price
                      <span className="ml-1 text-red-500">*</span>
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
                        className={`h-12 w-full rounded-lg bg-[#f8f9fa] pl-10 pr-4 text-lg font-bold outline-none focus:ring-2 focus:ring-black ${
                          errors.price?.amount ? "ring-2 ring-red-500" : ""
                        }`}
                      />
                    </div>

                    {errors.price?.amount && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.price.amount.message}
                      </p>
                    )}
                  </div>

                  {/* CURRENCY */}

                  <div>
                    <label
                      htmlFor="currency"
                      className="mb-2 block text-sm font-medium"
                    >
                      Currency
                    </label>

                    <select
                      id="currency"
                      {...register("price.currency")}
                      className="h-12 w-full cursor-pointer appearance-none rounded-lg bg-[#f8f9fa] px-4 text-sm font-medium outline-none focus:ring-2 focus:ring-black"
                    >
                      <option value="INR">INR (₹ - Indian Rupee)</option>

                      <option value="USD">USD ($ - US Dollar)</option>

                      <option value="EUR">EUR (€ - Euro)</option>
                    </select>

                    <p className="mt-2 text-xs text-gray-500">
                      Default currency: INR
                    </p>
                  </div>
                </div>

                {/* PRICE PREVIEW */}

                <div className="mt-6 flex flex-col justify-between gap-3 rounded-lg bg-[#f3f4f5] p-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-gray-500">
                      <Wallet />
                    </span>

                    <span className="text-sm text-gray-500">Product Price</span>
                  </div>

                  <span className="text-lg font-semibold">
                    {currencySymbol}
                    {Number(amount || 0).toLocaleString()}
                  </span>
                </div>
              </section>

              {/* =================================
                                SUBMIT
                            ================================= */}

              <div className="flex flex-col items-center justify-between gap-4 rounded-xl bg-white p-6 shadow-sm sm:flex-row">
                <div className="flex w-full gap-3 sm:w-auto">
                  <button
                    type="button"
                    className="w-1/2 rounded-lg bg-gray-100 px-6 py-3 text-sm transition hover:bg-gray-200 sm:w-auto"
                  >
                    Discard
                  </button>
                  {/* 
                  <button
                    type="button"
                    className="w-1/2 rounded-lg bg-gray-100 px-6 py-3 text-sm transition hover:bg-gray-200 sm:w-auto"
                  >
                    Save Draft
                  </button> */}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-black px-8 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Creating Product...
                    </>
                  ) : (
                    <>
                      Create Product
                      <span className="material-symbols-outlined text-[18px]">
                        <MoveRight />
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* =================================
                            RIGHT SIDE
                        ================================= */}

            <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:col-span-5">
              {/* LIVE PREVIEW */}

              {/* Live Customer Preview */}
              <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">
                      Live Preview
                    </h3>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      Customer view
                    </p>
                  </div>

                  <span className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    LIVE
                  </span>
                </div>

                {/* Product Card */}
                <div className="p-4">
                  <div className="rounded-xl border border-gray-100 overflow-hidden bg-gray-50">
                    {/* Image */}
                    <div className="relative aspect-[4/4.5] bg-gray-100 overflow-hidden">
                      {images.length > 0 ? (
                        <img
                          src={images[0].preview}
                          alt="Product preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                          <span className="material-symbols-outlined text-3xl">
                            image
                          </span>
                          <span className="text-[11px] mt-2">
                            Product image
                          </span>
                        </div>
                      )}

                      {/* Small badge */}
                      {images.length > 1 && (
                        <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-1 rounded-md backdrop-blur-sm">
                          +{images.length - 1} photos
                        </span>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="p-3.5 bg-white">
                      <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">
                        SNITCH
                      </p>

                      <h4 className="text-sm font-medium text-gray-900 truncate">
                        {title || "Product Title"}
                      </h4>

                      <div className="flex items-center justify-between mt-2">
                        <p className="text-sm font-semibold text-gray-900">
                          {amount
                            ? `${currency === "INR" ? "₹" : currency === "USD" ? "$" : "€"}${amount}`
                            : "₹0"}
                        </p>

                        <button
                          type="button"
                          className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition"
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            <Heart />
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Preview info */}
                  <div className="mt-3 flex items-center justify-between text-[10px] text-gray-400">
                    <span>
                      {images.length} {images.length === 1 ? "image" : "images"}
                    </span>

                    <span>Preview updates automatically</span>
                  </div>
                </div>
              </div>

              {/* SCHEMA CHECK */}

              {/* <div className="rounded-xl bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">
                    Mongoose Schema Validation
                  </span>

                  <span className="material-symbols-outlined text-[18px]">
                    data_object
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <SchemaRow name="title" value="String (req)" />

                  <SchemaRow name="description" value="String (req)" />

                  <SchemaRow name="price.amount" value="Number (req)" />

                  <SchemaRow name="price.currency" value="INR / USD / EUR" />

                  <SchemaRow
                    name="images"
                    value={`[${images.length}] uploaded`}
                  />

                  <div className="flex items-center justify-between rounded bg-gray-100 p-2">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px] text-gray-500">
                        lock
                      </span>

                      <span className="font-mono text-xs text-gray-500">
                        seller
                      </span>
                    </div>

                    <span className="text-[10px] text-gray-500">
                      req.user._id
                    </span>
                  </div>
                </div>
              </div> */}
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
};

/* =================================
   SCHEMA ROW
================================= */

const SchemaRow = ({ name, value }) => {
  return (
    <div className="flex items-center justify-between rounded bg-[#f3f4f5] p-2">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-[16px]">
          check_circle
        </span>

        <span className="font-mono text-xs font-medium">{name}</span>
      </div>

      <span className="text-[10px] text-gray-500">{value}</span>
    </div>
  );
};

export default CreateProduct;
