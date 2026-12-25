// Backend: Express server connected to MongoDB
// It saves the users and the orders

import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const app = express();
app.use(express.json());

// Use the online database if MONGODB_URI is set, otherwise the one on this computer
const url = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";

mongoose.connect(url, { dbName: "kaarigar" })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB connection error:", err.message));


// ---------- Models ----------

const User = mongoose.model("User", new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
}));

const Order = mongoose.model("Order", new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  city: { type: String, required: true },
  address: { type: String, required: true },
  payment: { type: String, required: true },
  items: [{ name: String, price: Number, quantity: Number }],
  total: { type: Number, required: true },
  status: { type: String, default: "Pending" },
  date: { type: Date, default: Date.now }
}));


// ---------- Users ----------

// Sign up: create a new user
app.post("/api/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const exists = await User.findOne({ email: String(email) });
    if (exists) {
      return res.status(400).json({ message: "An account with this email already exists." });
    }

    // Never save the real password, only the hashed one
    const hashed = await bcrypt.hash(String(password), 10);
    const user = await User.create({ name: name, email: email, password: hashed });
    res.json({ id: user._id, name: user.name, email: user.email });
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
});

// Login: check the email and password
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email) });

    if (!user || !(await bcrypt.compare(String(password), user.password))) {
      return res.status(400).json({ message: "Wrong email or password." });
    }
    res.json({ id: user._id, name: user.name, email: user.email });
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ message: "Server error. Please try again." });
  }
});


// ---------- Orders ----------

// Save a new order
app.post("/api/orders", async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.json(order);
  } catch (err) {
    console.log(err.message);
    res.status(400).json({ message: "Could not place the order. Please try again." });
  }
});

// Get all orders of one user, newest first
app.get("/api/orders/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).sort({ date: -1 });
    res.json(orders);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ message: "Could not load your orders." });
  }
});


// On Vercel the server is started for us, so only listen on our own computer
if (!process.env.VERCEL) {
  app.listen(5000, () => console.log("Server running on http://localhost:5000"));
}

export default app;
