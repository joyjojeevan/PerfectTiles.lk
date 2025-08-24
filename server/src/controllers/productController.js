import Product from "../models/Product.js";

export async function getProducts(req, res) {
  try {
    const { q, category, minPrice, maxPrice, material, unit, brand, surfaceType, minLength, maxLength, minWidth, maxWidth, sort } = req.query;

    const filter = {};
    if (q) {
      const regex = new RegExp(q, "i");
      filter.$or = [{ name: regex }, { description: regex }];
    }
    if (category) {
      const categories = category.split(",").map((c) => c.trim()).filter(Boolean);
      if (categories.length > 0) filter.category = { $in: categories };
    }
    if (material) filter.material = material;
    if (unit) filter.unit = unit;
    if (brand) filter.brand = brand;
    if (surfaceType) filter.surfaceType = surfaceType;
    if (minLength || maxLength) {
      filter["dimensions.length"] = {};
      if (minLength) filter["dimensions.length"].$gte = Number(minLength);
      if (maxLength) filter["dimensions.length"].$lte = Number(maxLength);
    }
    if (minWidth || maxWidth) {
      filter["dimensions.width"] = {};
      if (minWidth) filter["dimensions.width"].$gte = Number(minWidth);
      if (maxWidth) filter["dimensions.width"].$lte = Number(maxWidth);
    }
    if (minPrice || maxPrice) {
      filter.pricePerUnit = {};
      if (minPrice) filter.pricePerUnit.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerUnit.$lte = Number(maxPrice);
    }

    let sortSpec = { createdAt: -1 };
    if (sort === "price_asc") sortSpec = { pricePerUnit: 1 };
    else if (sort === "price_desc") sortSpec = { pricePerUnit: -1 };
    else if (sort === "newest") sortSpec = { createdAt: -1 };

    const products = await Product.find(filter).sort(sortSpec);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
}

export async function getProductById(req, res) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: "Invalid product id" });
  }
}

export async function getCategories(_req, res) {
  try {
    const categories = await Product.distinct("category");
    res.json(categories.sort());
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch categories" });
  }
}


