require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "buyer-portal",
  })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static
app.use(express.static("public"));

// Routes
const authRoutes = require("./routes/authRoutes");

app.get("/", (req, res) => {
  res.redirect("/login");
});

app.use("/", authRoutes);

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
