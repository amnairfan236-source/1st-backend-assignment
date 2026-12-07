const Product = require("../models/Product");

// Get all products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch products", error: error.message });
  }
};

// Get single product by ID
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching product", error: error.message });
  }
};

// Create a new product
const createProduct = async (req, res) => {
  try {
    const { name, price, category, image, description, stock } = req.body;
    const product = await Product.create({
      name,
      price,
      category,
      image,
      description,
      stock,
    });
    res.status(201).json(product);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Failed to create product", error: error.message });
  }
};

// Seed sample products into MongoDB
const seedProducts = async (req, res) => {
  try {
    const count = await Product.countDocuments();
    if (count > 0) {
      return res
        .status(200)
        .json({ message: "Products already exist in database" });
    }

    const sampleProducts = [
      {
        name: "Classic Cotton Hoodie",
        price: 3499,
        category: "Men",
        image:
          "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
        description: "Soft fleece-lined everyday hoodie with a relaxed fit.",
        stock: 15,
      },
      {
        name: "Everyday Leather Sneakers",
        price: 5999,
        category: "Footwear",
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
        description: "Lightweight cushioned sneakers built for all-day comfort.",
        stock: 10,
      },
      {
        name: "Minimalist Crossbody Bag",
        price: 2799,
        category: "Accessories",
        image:
          "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
        description:
          "Compact daily bag with zippered compartments and adjustable strap.",
        stock: 20,
      },
    ];

    const created = await Product.insertMany(sampleProducts);
    res.status(201).json(created);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to seed products", error: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  seedProducts,
};