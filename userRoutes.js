const express = require("express");
const router = express.Router();
const { protect, requireRole } = require("../middleware/authMiddleware");
const { registerUser, loginUser } = require("../controllers/userController");
const User = require("../models/User");
const Product = require("../models/Product");

// 🟢 REGISTER
router.post("/register", registerUser);

// 🔐 LOGIN
router.post("/login", loginUser);

// 🔒 PROFILE
router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==============================
// 👑 ADMIN ROUTES
// ==============================

// 📊 GET ALL USERS - admin only
router.get("/all", protect, requireRole("admin"), async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🗑️ DELETE USER - admin only
router.delete("/:id", protect, requireRole("admin"), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted ✅" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;