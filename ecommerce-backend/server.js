require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ----------------------
// MIDDLEWARE
// ----------------------
app.use(cors());
app.use(express.json());

// ----------------------
// DATABASE CONNECTION
// ----------------------
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => {
    console.log("❌ DB Error:", err.message);
    process.exit(1);
  });

// ----------------------
// SCHEMAS
// ----------------------

// Product Schema
const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    default: ""
  }
}, { timestamps: true });

const Product = mongoose.model("Product", ProductSchema);


// Order Schema
const OrderSchema = new mongoose.Schema({
  items: {
    type: Array,
    required: true
  },
  total: {
    type: Number,
    required: true
  }
}, { timestamps: true });

const Order = mongoose.model("Order", OrderSchema);


// ----------------------
// ROUTES
// ----------------------

// Health Check
app.get("/", (req, res) => {
  res.send("E-Commerce API Running 🚀");
});

// ----------------------
// PRODUCT ROUTES
// ----------------------

// Get all products
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add product
app.post("/products", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete product (admin feature)
app.delete("/products/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ----------------------
// ORDER ROUTES
// ----------------------

// Create order
app.post("/orders", async (req, res) => {
  try {
    const order = new Order({
      items: req.body.items,
      total: req.body.total
    });

    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all orders
app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ----------------------
// SERVER
// ----------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});