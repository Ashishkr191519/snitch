import mongoose from "mongoose";
import dotenv from "dotenv";
import { connectToDB } from "./config/db.js";
import userModel from "./models/user.model.js";
import productModel from "./models/product.model.js";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

// Curated high-resolution editorial luxury menswear imagery (Unsplash Fashion Atelier)
const productsData = [
  {
    title: "Minimalist Linen Cuban Collar Shirt",
    description:
      "Crafted from 100% breathable organic French linen. Designed with a relaxed camp collar, mother-of-pearl buttons, and a dropped shoulder silhouette perfect for effortless modern luxury.",
    category: "Men",
    price: { amount: 1899, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=1000&auto=format&fit=crop&q=80",
        alt: "Minimalist Linen Cuban Collar Shirt Front View",
      },
      {
        url: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1000&auto=format&fit=crop&q=80",
        alt: "Minimalist Linen Cuban Collar Shirt Fabric Detail",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stocks: [15, 25, 20, 10],
  },
  {
    title: "Heavyweight Boxy Oversized Tee",
    description:
      "280 GSM premium combed cotton with a dense hand-feel. Features a ribbed high-neck collar, clean drop-cut shoulders, and anti-fade reactive garment dye.",
    category: "Men",
    price: { amount: 1299, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1000&auto=format&fit=crop&q=80",
        alt: "Heavyweight Boxy Oversized White Tee",
      },
      {
        url: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1000&auto=format&fit=crop&q=80",
        alt: "Heavyweight Boxy Oversized Black Tee",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stocks: [30, 40, 35, 18],
  },
  {
    title: "Pleated Relaxed Tailored Trousers",
    description:
      "Double-pleated front with an architectural drape. Tailored from a premium viscose-wool blend with a tapered hem and concealed side waist adjusters.",
    category: "Men",
    price: { amount: 2499, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1000&auto=format&fit=crop&q=80",
        alt: "Pleated Relaxed Tailored Trousers Full View",
      },
      {
        url: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1000&auto=format&fit=crop&q=80",
        alt: "Pleated Relaxed Tailored Trousers Detail",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stocks: [12, 20, 18, 8],
  },
  {
    title: "Suede Leather Minimalist Bomber",
    description:
      "Supple faux-suede shell lined with silky cupro. Designed with matte oxidized silver YKK hardware, tailored ribbed trims, and hidden interior passport pockets.",
    category: "Men",
    price: { amount: 4499, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1000&auto=format&fit=crop&q=80",
        alt: "Suede Leather Minimalist Bomber Jacket",
      },
      {
        url: "https://images.unsplash.com/photo-1544441893-675973e31985?w=1000&auto=format&fit=crop&q=80",
        alt: "Suede Leather Minimalist Bomber Back Detail",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stocks: [8, 14, 12, 6],
  },
  {
    title: "Structured Double-Breasted Atelier Blazer",
    description:
      "Peak lapels, natural horn buttons, and a modern unstructured canvas that molds to your body. The definitive modern statement piece for formal and high-street styling.",
    category: "Men",
    price: { amount: 4999, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1000&auto=format&fit=crop&q=80",
        alt: "Structured Double-Breasted Atelier Blazer",
      },
      {
        url: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=1000&auto=format&fit=crop&q=80",
        alt: "Blazer Silhouette & Lapel Detail",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stocks: [6, 12, 10, 5],
  },
  {
    title: "Waffle Knit Relaxed Polo",
    description:
      "Crafted with open-stitch breathable waffle cotton. Features a retro spread collar, rib-banded cuffs, and an airy texture for all-day quiet luxury comfort.",
    category: "Men",
    price: { amount: 1699, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=1000&auto=format&fit=crop&q=80",
        alt: "Waffle Knit Relaxed Polo Shirt",
      },
      {
        url: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1000&auto=format&fit=crop&q=80",
        alt: "Waffle Knit Collar & Weave Texture",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stocks: [18, 28, 22, 12],
  },
  {
    title: "Raw Japanese Selvedge Straight Jeans",
    description:
      "13.5 oz unwashed sanforized red-line selvedge denim. Constructed with tonal stitching, solid copper rivets, and a classic mid-rise straight leg cut.",
    category: "Men",
    price: { amount: 2899, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=1000&auto=format&fit=crop&q=80",
        alt: "Raw Japanese Selvedge Straight Jeans",
      },
      {
        url: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1000&auto=format&fit=crop&q=80",
        alt: "Selvedge Denim Stitching Detail",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stocks: [14, 22, 19, 9],
  },
  {
    title: "Chunky Cable-Knit Oversized Cardigan",
    description:
      "Spun from ultra-soft Merino wool blend yarns. Features vintage tortoise-shell buttons, dropped shoulder seams, and deep patch pockets.",
    category: "Men",
    price: { amount: 3299, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=1000&auto=format&fit=crop&q=80",
        alt: "Chunky Cable-Knit Oversized Cardigan",
      },
      {
        url: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1000&auto=format&fit=crop&q=80",
        alt: "Cable Knit Weave Texture",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stocks: [10, 16, 14, 7],
  },
  {
    title: "Monochrome Minimalist Trench Coat",
    description:
      "Water-repellent technical gabardine fabric. Cut long with a storm flap, adjustable belt, storm cuffs, and deep welt pockets for clean architectural street presence.",
    category: "Men",
    price: { amount: 5999, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1548883354-7622d03aca27?w=1000&auto=format&fit=crop&q=80",
        alt: "Monochrome Minimalist Trench Coat",
      },
      {
        url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=1000&auto=format&fit=crop&q=80",
        alt: "Trench Coat Back & Collar Detail",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stocks: [5, 10, 8, 4],
  },
  {
    title: "Relaxed Parachute Cargo Trousers",
    description:
      "Crafted from ultra-lightweight ripstop nylon. Features 6 multi-utility 3D cargo pockets, bungee drawstrings at waist and ankle hems for custom convertible draping.",
    category: "Men",
    price: { amount: 2299, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?w=1000&auto=format&fit=crop&q=80",
        alt: "Relaxed Parachute Cargo Trousers",
      },
      {
        url: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=1000&auto=format&fit=crop&q=80",
        alt: "Utility Cargo Pockets Detail",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stocks: [16, 26, 20, 11],
  },
  {
    title: "Textured Seersucker Resort Shirt",
    description:
      "Puckered breathable seersucker cotton engineered to keep skin cool in high humidity. Classic relaxed fit with an open revere collar and tonal stitching.",
    category: "Men",
    price: { amount: 1799, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=1000&auto=format&fit=crop&q=80",
        alt: "Textured Seersucker Resort Shirt",
      },
      {
        url: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1000&auto=format&fit=crop&q=80",
        alt: "Seersucker Fabric Texture Detail",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stocks: [15, 24, 18, 8],
  },
  {
    title: "Brushed Mohair Blend Crewneck Sweater",
    description:
      "Super-soft brushed finish with an organic ombré gradient. Ribbed cuffs and hem provide a snug structured drape over tailored trousers or denim.",
    category: "Men",
    price: { amount: 3199, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1000&auto=format&fit=crop&q=80",
        alt: "Brushed Mohair Blend Crewneck Sweater",
      },
      {
        url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&auto=format&fit=crop&q=80",
        alt: "Mohair Knit Texture Detail",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stocks: [9, 15, 12, 6],
  },
];

async function seed() {
  try {
    console.log("Connecting to Database...");
    await connectToDB();

    // 1. Find the registered Seller account
    const seller = await userModel.findOne({ role: "seller" });
    if (!seller) {
      console.error(
        "\n❌ No Seller account found in the database!\n" +
          "👉 Please first open your website (http://localhost:5173/auth/register)\n" +
          "👉 Register your account as 'Store Owner (Seller)'\n" +
          "👉 Then run this script again: node backend/src/seed-products.js\n"
      );
      process.exit(1);
    }

    console.log(`\n✅ Found Official Store Owner: ${seller.fullname} (${seller.email})`);

    // 2. Clear existing products to prevent duplicates
    const deleteResult = await productModel.deleteMany({});
    console.log(`Cleared ${deleteResult.deletedCount} existing products.`);

    // 3. Prepare product documents with variants and high-res images
    const productsToInsert = productsData.map((item) => {
      const variants = item.sizes.map((size, index) => ({
        images: item.images.map((img) => ({ url: img.url })),
        stock: item.stocks[index] || 15,
        attributes: new Map([["Size", size]]),
        price: {
          amount: item.price.amount,
          currency: item.price.currency,
        },
      }));

      return {
        title: item.title,
        description: item.description,
        seller: seller._id,
        price: item.price,
        category: item.category,
        images: item.images,
        variants,
      };
    });

    // 4. Insert products
    const inserted = await productModel.insertMany(productsToInsert);
    console.log(`\n🎉 SUCCESS! Inserted ${inserted.length} luxury products with high-resolution images!`);
    console.log("==================================================");
    inserted.forEach((p, idx) => {
      console.log(`${idx + 1}. ${p.title} — ₹${p.price.amount} [Variants: ${p.variants.length}]`);
    });
    console.log("==================================================");
    console.log("Check your storefront at: http://localhost:5173/home");

    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
}

seed();
