const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

//Route(s
app.use("/api/auth",authRoutes);
app.use("/api/blog",blogRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Blog API is Running...");
});

module.exports = app;