const express = require("express");
const router = express.Router();
const {
  register,
  login,
  dashboard,
  toggleFavourite,
} = require("../controllers/authController");

// pages
router.get("/login", (req, res) => res.render("login"));
router.get("/register", (req, res) => res.render("register"));

// actions
router.post("/register", register);
router.post("/login", login);

// dashboard
router.get("/dashboard", dashboard);

// favourite
router.post("/favourite", toggleFavourite);

router.get("/logout", (req, res) => {
  res.redirect("/login");
});

module.exports = router;
