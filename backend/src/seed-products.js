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

// Curated high-resolution editorial luxury fashion catalog (Men, Women, Kids)
const productsData = [
  // =========================================================================
  // MEN'S COLLECTION (10 STYLES)
  // =========================================================================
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

  // =========================================================================
  // WOMEN'S COLLECTION (10 STYLES)
  // =========================================================================
  {
    title: "Minimalist Satin Slip Midi Dress",
    description:
      "Cut on the bias from liquid-drape silk-touch satin. Features delicate adjustable spaghetti straps, a soft cowl neckline, and a fluid silhouette that skims the body effortlessly.",
    category: "Women",
    price: { amount: 2799, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1000&auto=format&fit=crop&q=80",
        alt: "Minimalist Satin Slip Midi Dress Front",
      },
      {
        url: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=1000&auto=format&fit=crop&q=80",
        alt: "Satin Dress Drape and Hem Detail",
      },
    ],
    sizes: ["XS", "S", "M", "L"],
    stocks: [12, 24, 20, 8],
  },
  {
    title: "Tailored Relaxed Double-Breasted Blazer",
    description:
      "An oversized boyfriend silhouette woven from fine wool-blend gabardine. Structured padded shoulders, sleek jetted pockets, and tonal horn buttons for modern power dressing.",
    category: "Women",
    price: { amount: 4499, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&auto=format&fit=crop&q=80",
        alt: "Women's Tailored Double-Breasted Blazer",
      },
      {
        url: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=1000&auto=format&fit=crop&q=80",
        alt: "Blazer Lapel & Shoulder Tailoring Detail",
      },
    ],
    sizes: ["XS", "S", "M", "L"],
    stocks: [8, 16, 14, 6],
  },
  {
    title: "Pleated Wide-Leg High-Rise Trousers",
    description:
      "Crisp double front pleats cascading into an elongated wide-leg profile. Crafted with a contoured high waistband, concealed zip fly, and breathable fluid twill fabric.",
    category: "Women",
    price: { amount: 2399, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1000&auto=format&fit=crop&q=80",
        alt: "Pleated Wide-Leg High-Rise Trousers Full Silhouette",
      },
      {
        url: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=1000&auto=format&fit=crop&q=80",
        alt: "Pleated Trouser Fabric & Waistband Detail",
      },
    ],
    sizes: ["XS", "S", "M", "L"],
    stocks: [14, 25, 22, 10],
  },
  {
    title: "Pure Silk Button-Down Atelier Blouse",
    description:
      "Spun from 100% mulberry silk with a subtle pearlescent sheen. Features mother-of-pearl buttons, a French collar, and relaxed bishop sleeves with extended cuffs.",
    category: "Women",
    price: { amount: 2199, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1551803091-e20673f15770?w=1000&auto=format&fit=crop&q=80",
        alt: "Pure Silk Button-Down Atelier Blouse",
      },
      {
        url: "https://images.unsplash.com/photo-1554412933-514a83d2f3c8?w=1000&auto=format&fit=crop&q=80",
        alt: "Silk Blouse Texture and Button Detail",
      },
    ],
    sizes: ["XS", "S", "M", "L"],
    stocks: [10, 20, 18, 9],
  },
  {
    title: "Textured Ribbed Knit Column Dress",
    description:
      "Full-length ribbed knit dress sculpted to hug your contours while offering supreme stretch and softness. Features an elegant jewel neckline and a subtle side walking slit.",
    category: "Women",
    price: { amount: 2599, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1000&auto=format&fit=crop&q=80",
        alt: "Textured Ribbed Knit Column Dress Front",
      },
      {
        url: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000&auto=format&fit=crop&q=80",
        alt: "Ribbed Knit Weave & Silhouette Detail",
      },
    ],
    sizes: ["XS", "S", "M", "L"],
    stocks: [15, 26, 20, 10],
  },
  {
    title: "Cropped Raw-Hem Denim Trucker Jacket",
    description:
      "Rigid 100% cotton heritage denim washed to an authentic vintage fade. Designed with a boxy cropped silhouette, chest flap pockets, and distressed raw edge hems.",
    category: "Women",
    price: { amount: 3199, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1544441893-675973e31985?w=1000&auto=format&fit=crop&q=80",
        alt: "Cropped Raw-Hem Denim Trucker Jacket",
      },
      {
        url: "https://images.unsplash.com/photo-1550614000-4895a10e1bfd?w=1000&auto=format&fit=crop&q=80",
        alt: "Denim Wash & Metal Button Detail",
      },
    ],
    sizes: ["XS", "S", "M", "L"],
    stocks: [9, 18, 15, 7],
  },
  {
    title: "Relaxed Parachute Cargo Trousers",
    description:
      "Crafted from ultra-lightweight ripstop nylon. Features 6 multi-utility 3D cargo pockets, bungee drawstrings at waist and ankle hems for custom convertible draping.",
    category: "Women",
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
    sizes: ["XS", "S", "M", "L"],
    stocks: [16, 28, 22, 12],
  },
  {
    title: "Chunky Cable-Knit Cropped Cardigan",
    description:
      "Loomed from plush alpaca and wool blend fibers. Designed with an open V-neck, oversized vintage mock-horn buttons, and deep rib knit trims.",
    category: "Women",
    price: { amount: 2899, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=1000&auto=format&fit=crop&q=80",
        alt: "Chunky Cable-Knit Cropped Cardigan",
      },
      {
        url: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1000&auto=format&fit=crop&q=80",
        alt: "Cable Knit Pattern & Button Detail",
      },
    ],
    sizes: ["XS", "S", "M", "L"],
    stocks: [11, 20, 16, 8],
  },
  {
    title: "Floral Tiered Bohemian Maxi Dress",
    description:
      "Airy georgette fabric adorned with botanical artisan prints. Cut with romantic tiered flounces, a cinched drawstring waist, and gentle flutter sleeves.",
    category: "Women",
    price: { amount: 3499, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1000&auto=format&fit=crop&q=80",
        alt: "Floral Tiered Bohemian Maxi Dress",
      },
      {
        url: "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=1000&auto=format&fit=crop&q=80",
        alt: "Floral Georgette Pattern Detail",
      },
    ],
    sizes: ["XS", "S", "M", "L"],
    stocks: [10, 18, 14, 6],
  },
  {
    title: "Architectural Belted Trench Coat",
    description:
      "Durable weather-resistant cotton gabardine tailored in a storm-shield trench profile. Complete with buckle wrist cuffs, high lapels, and a sash tie belt.",
    category: "Women",
    price: { amount: 5499, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000&auto=format&fit=crop&q=80",
        alt: "Architectural Belted Trench Coat",
      },
      {
        url: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=1000&auto=format&fit=crop&q=80",
        alt: "Trench Belt & Storm Lapel Detail",
      },
    ],
    sizes: ["XS", "S", "M", "L"],
    stocks: [6, 12, 10, 5],
  },

  // =========================================================================
  // KIDS' COLLECTION (8 STYLES)
  // =========================================================================
  {
    title: "Organic Cotton Colorblock Boxy Tee",
    description:
      "Super-combed 100% GOTS certified organic cotton that's ultra-gentle on sensitive skin. Features durable reinforced seams, tagless neckline, and retro pastel block panels.",
    category: "Kids",
    price: { amount: 899, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=1000&auto=format&fit=crop&q=80",
        alt: "Organic Cotton Colorblock Kids Tee",
      },
      {
        url: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1000&auto=format&fit=crop&q=80",
        alt: "Kids Playful Everyday T-shirt Fit",
      },
    ],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    stocks: [25, 35, 30, 18],
  },
  {
    title: "Classic Relaxed Stretch Denim Overalls",
    description:
      "Durable stretch-blend denim with adjustable brass buckle shoulder straps. Built with functional kangaroo bib pockets, side button tabs, and reinforced knees for play.",
    category: "Kids",
    price: { amount: 1699, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=1000&auto=format&fit=crop&q=80",
        alt: "Classic Stretch Denim Kids Overalls",
      },
      {
        url: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=1000&auto=format&fit=crop&q=80",
        alt: "Denim Overalls Buckle & Pocket Detail",
      },
    ],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    stocks: [18, 26, 22, 12],
  },
  {
    title: "Vintage Wash Denim Trucker Jacket",
    description:
      "Timeless mini-me trucker jacket in soft enzyme-washed denim. Easy snap buttons, turn-down collar, and dual flap chest pockets engineered for durability and style.",
    category: "Kids",
    price: { amount: 1999, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1543807535-eceef0bc6599?w=1000&auto=format&fit=crop&q=80",
        alt: "Kids Vintage Wash Denim Trucker Jacket",
      },
      {
        url: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=1000&auto=format&fit=crop&q=80",
        alt: "Denim Jacket Wash & Fit Detail",
      },
    ],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    stocks: [14, 20, 18, 10],
  },
  {
    title: "Cozy Fleece Zip Hoodie & Joggers Set",
    description:
      "Brushed thermal fleece 2-piece set with a kangaroo pocket hoodie and elasticated drawstring joggers. Ultra warm, soft, and breathable for all-day active comfort.",
    category: "Kids",
    price: { amount: 1899, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=1000&auto=format&fit=crop&q=80",
        alt: "Cozy Fleece Zip Hoodie & Joggers Set",
      },
      {
        url: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=1000&auto=format&fit=crop&q=80",
        alt: "Fleece Fabric & Ribbed Cuffs Detail",
      },
    ],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    stocks: [20, 30, 25, 15],
  },
  {
    title: "Sunlit Gingham Tiered Cotton Dress",
    description:
      "Woven from 100% breathable poplin cotton with a classic gingham pattern. Designed with a tiered ruffle skirt, sweet cap sleeves, and a soft inner cotton lining.",
    category: "Kids",
    price: { amount: 1499, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=1000&auto=format&fit=crop&q=80",
        alt: "Sunlit Gingham Tiered Cotton Kids Dress",
      },
      {
        url: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1000&auto=format&fit=crop&q=80",
        alt: "Gingham Fabric & Ruffle Hem Detail",
      },
    ],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    stocks: [15, 24, 20, 10],
  },
  {
    title: "Striped Breathable Pique Polo",
    description:
      "Classic heritage knit pique cotton with horizontal contrast stripes. Features a soft ribbed collar, 2-button placket, and vented side hems for flexible movement.",
    category: "Kids",
    price: { amount: 999, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=1000&auto=format&fit=crop&q=80",
        alt: "Striped Breathable Pique Kids Polo",
      },
      {
        url: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=1000&auto=format&fit=crop&q=80",
        alt: "Polo Collar & Fabric Detail",
      },
    ],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    stocks: [22, 32, 28, 14],
  },
  {
    title: "Relaxed Utility Cargo Pants",
    description:
      "Durable stretch cotton twill with an adjustable inner waistband to grow with them. Features deep flap cargo pockets and elastic ankle cuffs.",
    category: "Kids",
    price: { amount: 1299, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=1000&auto=format&fit=crop&q=80",
        alt: "Kids Relaxed Utility Cargo Pants",
      },
      {
        url: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=1000&auto=format&fit=crop&q=80",
        alt: "Cargo Pocket & Twill Stitch Detail",
      },
    ],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    stocks: [18, 28, 24, 12],
  },
  {
    title: "Chunky Cable-Knit Crewneck Jumper",
    description:
      "Ultra-soft non-scratchy cotton-knit sweater with traditional cable patterning. Cozy ribbed collar, cuffs, and hem to keep warmth locked in on chilly days.",
    category: "Kids",
    price: { amount: 1599, currency: "INR" },
    images: [
      {
        url: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1000&auto=format&fit=crop&q=80",
        alt: "Kids Chunky Cable-Knit Crewneck Jumper",
      },
      {
        url: "https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=1000&auto=format&fit=crop&q=80",
        alt: "Cable Knit Pattern & Neckline Detail",
      },
    ],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    stocks: [16, 25, 20, 10],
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
    console.log(`\n🎉 SUCCESS! Inserted ${inserted.length} products across Men, Women & Kids!`);
    console.log("==================================================");

    const counts = {};
    inserted.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    console.log("Category breakdown:");
    Object.entries(counts).forEach(([cat, num]) => {
      console.log(`  - ${cat}: ${num} products`);
    });

    console.log("==================================================");
    inserted.forEach((p, idx) => {
      console.log(
        `${String(idx + 1).padStart(2, " ")}. [${p.category.padEnd(5, " ")}] ${p.title} — ₹${p.price.amount} (${p.variants.length} sizes)`
      );
    });
    console.log("==================================================");
    console.log("Check your storefront at:");
    console.log("  • Shop All: http://localhost:5173/home");
    console.log("  • Men:      http://localhost:5173/home/mens");
    console.log("  • Women:    http://localhost:5173/home/womens");
    console.log("  • Kids:     http://localhost:5173/home/kids");

    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
}

seed();
