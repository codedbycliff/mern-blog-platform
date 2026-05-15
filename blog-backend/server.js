require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();

app.use(cors());
app.use(express.json());

/* ---------------- DB ---------------- */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ DB ERROR:", err));

/* ---------------- USER SCHEMA ---------------- */
const UserSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
});

const User = mongoose.model("User", UserSchema);

/* ---------------- BLOG SCHEMA ---------------- */
const BlogSchema = new mongoose.Schema(
  {
    title: String,
    content: String,
    likes: { type: Number, default: 0 },
    comments: [{ text: String }],
  },
  { timestamps: true }
);

const Blog = mongoose.model("Blog", BlogSchema);

/* ---------------- AUTH ROUTES ---------------- */

// REGISTER
app.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ error: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hashedPassword,
    });

    await user.save();

    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: "Registration failed" });
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user._id }, "secret123", {
      expiresIn: "1d",
    });

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
});

/* ---------------- BLOG ROUTES ---------------- */

// GET ALL BLOGS
app.get("/blogs", async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json(blogs);
});

// CREATE BLOG
app.post("/blogs", async (req, res) => {
  const blog = new Blog(req.body);
  await blog.save();
  res.json(blog);
});

// DELETE BLOG
app.delete("/blogs/:id", async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// EDIT BLOG
app.put("/blogs/:id", async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json(blog);
});

// LIKE BLOG
app.put("/blogs/:id/like", async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  blog.likes += 1;
  await blog.save();

  res.json(blog);
});

// ADD COMMENT
app.post("/blogs/:id/comment", async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  blog.comments.push({ text: req.body.text });

  await blog.save();

  res.json(blog);
});

/* ---------------- SERVER ---------------- */
app.listen(5000, () => {
  console.log("🚀 Server running on 5000");
});