const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const { protect, requireRole } = require("../middleware/authMiddleware");

// 🟢 GET ALL PRODUCTS - public
router.get("/", async (req, res) => {
  try {
    const products = await Product.find()
      .populate("lastBidBy", "name email")
      .populate("winner", "name email")
      .sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🟢 CREATE PRODUCT - seller or admin only
router.post("/", protect, requireRole("seller", "admin"), async (req, res) => {
  try {
    let { name, description, startingPrice, durationMinutes } = req.body;

    if (!name || !description || !startingPrice) {
      return res.status(400).json({ message: "All fields required ❗" });
    }

    startingPrice = Number(startingPrice);
    if (isNaN(startingPrice) || startingPrice <= 0) {
      return res.status(400).json({ message: "Invalid starting price ❌" });
    }

    const duration = Number(durationMinutes) || 60;
    const endTime = new Date(Date.now() + duration * 60 * 1000);

    const product = new Product({
      name,
      description,
      startingPrice,
      currentBid: startingPrice,
      endTime,
      owner: req.user.id,
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🔐 PLACE BID - buyer only
router.post("/:id/bid", protect, requireRole("buyer"), async (req, res) => {
  try {
    let { amount } = req.body;
    amount = Number(amount);

    if (!amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ message: "Invalid bid amount ❌" });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found ❌" });
    }

    if (new Date() > new Date(product.endTime)) {
      product.status = "completed";
      if (product.lastBidBy) product.winner = product.lastBidBy;
      await product.save();
      return res.status(400).json({ message: "Auction has ended ⏱️" });
    }

    if (product.status === "completed") {
      return res.status(400).json({ message: "Auction already completed 🏆" });
    }

    if (amount <= product.currentBid) {
      return res.status(400).json({
        message: "Bid must be higher than current bid ❗",
      });
    }

    product.currentBid = amount;
    product.lastBidBy = req.user.id;
    await product.save();

    const io = req.app.get("io");
    io.to(req.params.id).emit("bid_updated", {
      productId: req.params.id,
      currentBid: amount,
      bidBy: req.user.id,
    });

    res.json({ message: "Bid placed successfully ✅", product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🧹 DELETE ALL - admin only
router.delete("/delete/all", protect, requireRole("admin"), async (req, res) => {
  try {
    await Product.deleteMany({});
    res.json({ message: "All products deleted ✅" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🗑️ DELETE ONE - seller or admin only
router.delete("/:id", protect, requireRole("seller", "admin"), async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found ❌" });
    }
    res.json({ message: "Product deleted successfully 🗑️" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;