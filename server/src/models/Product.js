import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["Floor", "Wall", "Kitchen", "Bathroom", "Outdoor"],
      required: true,
    },
    pricePerUnit: { type: Number, required: true }, // per sq.ft or m²
    unit: { type: String, enum: ["sqft", "sqm"], default: "sqft" },
    brand: { type: String },
    surfaceType: { type: String, enum: ["Matte", "Glossy", "Textured", "Satin"], default: "Matte" },
    dimensions: {
      length: Number, // in inches or cm
      width: Number,
      unit: { type: String, enum: ["inch", "cm"], default: "inch" },
    },
    material: { type: String },
    stock: { type: Number, default: 0 },
    images: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);


