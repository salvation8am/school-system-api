const dns = require('dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);


require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const logger = require("./middleware/logger");
const protect = require("./middleware/protect");
const adminOnly = require("./middleware/adminOnly");
const itemRoutes = require("./routes/items");
const chatRoutes = require("./routes/chat");

const app = express();

// MIDDLEWARE
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/chat", chatRoutes);


// ADMIN DASHBOARD ROUTE
app.get("/api/admin/dashboard", protect, adminOnly, (req, res) => {
  res.status(200).json({
    message: "Welcome to the admin dashboard"
  });
});

// TEST PROTECTED ROUTE
app.get("/api/auth/profile", protect, (req, res) => {
  res.status(200).json({
    message: "Profile accessed successfully",
    user: req.user
  });
});

// DEFAULT ROUTE
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to School System API"
  });
});

// 404 ERROR HANDLER
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// START SERVER
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`School System API running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
  }
};

startServer();