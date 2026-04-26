require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./config/db");

connectDB();

const app = express();

// ✅ Create HTTP server
const server = http.createServer(app);

// ✅ Setup Socket.io
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// ✅ Make io accessible in routes
app.set("io", io);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API running...");
});

// ==============================
// 🔴 SOCKET.IO EVENTS
// ==============================
io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  // Join auction room
  socket.on("join_auction", (productId) => {
    socket.join(productId);
    console.log(`User joined auction: ${productId}`);
  });

  // Leave auction room
  socket.on("leave_auction", (productId) => {
    socket.leave(productId);
    console.log(`User left auction: ${productId}`);
  });

  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});