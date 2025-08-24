import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "../models/Product.js";

dotenv.config();

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI, { dbName: process.env.MONGODB_DB || undefined });
  await Product.deleteMany({});
  await Product.insertMany([
    // Bathroom
    {
      name: "Classic Marble",
      description: "Elegant marble tile for bathrooms and kitchens",
      category: "Bathroom",
      pricePerUnit: 9.99,
      unit: "sqft",
      brand: "Eleganza",
      surfaceType: "Glossy",
      dimensions: { length: 12, width: 12, unit: "inch" },
      material: "Marble",
      stock: 120,
      images: [
        "https://images.unsplash.com/photo-1523419409543-1f6e5f12c1f0",
        "https://images.unsplash.com/photo-1616596874615-9aebfa849dc4",
      ],
    },
    {
      name: "Subway White",
      description: "Classic subway tile for bathroom walls",
      category: "Bathroom",
      pricePerUnit: 2.49,
      unit: "sqft",
      brand: "TileCo",
      surfaceType: "Glossy",
      dimensions: { length: 3, width: 6, unit: "inch" },
      material: "Ceramic",
      stock: 500,
      images: [
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36",
      ],
    },

    // Kitchen
    {
      name: "Hexagon Charcoal",
      description: "Modern hexagon matte for kitchen backsplash",
      category: "Kitchen",
      pricePerUnit: 4.99,
      unit: "sqft",
      brand: "StoneCraft",
      surfaceType: "Matte",
      dimensions: { length: 4, width: 4, unit: "inch" },
      material: "Porcelain",
      stock: 220,
      images: [
        "https://images.unsplash.com/photo-1600566753190-17f381df6c3b",
      ],
    },
    {
      name: "Mosaic Blue Mix",
      description: "Glass mosaic mix for vibrant kitchen walls",
      category: "Kitchen",
      pricePerUnit: 6.49,
      unit: "sqft",
      brand: "GlassWorks",
      surfaceType: "Glossy",
      dimensions: { length: 2, width: 2, unit: "inch" },
      material: "Glass",
      stock: 150,
      images: [
        "https://images.unsplash.com/photo-1519710164239-da123dc03ef4",
      ],
    },

    // Floor
    {
      name: "Oak Woodlook",
      description: "Durable wood-look porcelain for living floors",
      category: "Floor",
      pricePerUnit: 3.99,
      unit: "sqft",
      brand: "Duratile",
      surfaceType: "Textured",
      dimensions: { length: 8, width: 48, unit: "inch" },
      material: "Porcelain",
      stock: 300,
      images: [
        "https://images.unsplash.com/photo-1459535653751-d571815e906b",
      ],
    },

    // Outdoor
    {
      name: "Outdoor Slate",
      description: "Durable slate tile for outdoor patios",
      category: "Outdoor",
      pricePerUnit: 7.49,
      unit: "sqft",
      brand: "RockSolid",
      surfaceType: "Textured",
      dimensions: { length: 16, width: 16, unit: "inch" },
      material: "Slate",
      stock: 80,
      images: [
        "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af",
        "https://images.unsplash.com/photo-1582582494700-1f3f3b3b43c0",
      ],
    },
  ]);
  console.log("Seeded products");
  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});


