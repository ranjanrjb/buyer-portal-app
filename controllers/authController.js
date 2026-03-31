const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.send("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    res.redirect("/login");
  } catch (error) {
    console.log(error);
    res.send("Error registering user");
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.send("Invalid email or password");
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.send("Invalid email or password");
    }

    // Create token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    // Redirect to dashboard
    res.redirect(`/dashboard?token=${token}`);
  } catch (error) {
    console.log(error);
    res.send("Login failed");
  }
};

// DASHBOARD
exports.dashboard = async (req, res) => {
  try {
    const token = req.query.token;

    if (!token) return res.redirect("/login");

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    const properties = [
      { id: "1", title: "Modern Apartment", location: "NYC", price: "$1200" },
      { id: "2", title: "Cozy House", location: "Texas", price: "$900" },
      { id: "3", title: "Luxury Condo", location: "LA", price: "$2500" },
    ];

    res.render("dashboard", { user, properties, token });
  } catch (error) {
    console.log(error);
    res.redirect("/login");
  }
};

// TOGGLE FAVOURITE
exports.toggleFavourite = async (req, res) => {
  try {
    const { token, propertyId } = req.body;

    console.log("🔥 FAV ROUTE HIT");
    console.log("BODY:", req.body);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.send("User not found");
    }

    let favourites = user.favourites || [];

    if (favourites.includes(propertyId)) {
      favourites = favourites.filter((id) => id !== propertyId);
    } else {
      favourites.push(propertyId);
    }

    // 🔥 FORCE UPDATE (THIS FIXES YOUR ISSUE)
    await User.findByIdAndUpdate(
      decoded.id,
      { favourites: favourites },
      { new: true },
    );

    console.log("✅ UPDATED FAVOURITES:", favourites);

    res.redirect(`/dashboard?token=${token}`);
  } catch (error) {
    console.log("❌ ERROR:", error);
    res.send("Error updating favourites");
  }
};
