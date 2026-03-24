require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const itemRoutes = require("./routes/itemRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const leaderboardRoutes = require("./routes/leaderboardRoutes");

const app = express();

console.log("Server file started...");

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploads
app.use("/uploads", express.static("uploads"));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api", leaderboardRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("ReUseConnect API Running...");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

