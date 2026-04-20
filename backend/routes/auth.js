// const router = require("express").Router();
// const User = require("../models/User");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// // REGISTER
// router.post("/register", async (req, res) => {
//   const { name, email, password, address, phone } = req.body;

//   const user = await User.findOne({ email });
//   if (user) return res.json({ msg: "User already exists" });

//   const hash = await bcrypt.hash(password, 10);

//   await User.create({ name, email, password: hash, address, phone });

//   res.json({ msg: "Registered Successfully" });
// });

// // LOGIN
// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;

//   const user = await User.findOne({ email });
//   if (!user) return res.json({ msg: "User does not exist" });

//   const match = await bcrypt.compare(password, user.password);
//   if (!match) return res.json({ msg: "Wrong password" });

//   const token = jwt.sign({ id: user._id }, "secret");

//   res.json({ token, user });
// });

// module.exports = router;

const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ================= REGISTER =================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, address, phone } = req.body;

    // Check user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ msg: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      address,
      phone
    });

    res.json({ msg: "Registered Successfully", user: newUser });

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check user
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ msg: "User does not exist" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ msg: "Wrong password" });
    }

    // Generate token
    const token = jwt.sign({ id: user._id }, "secretkey", {
      expiresIn: "1d"
    });

    res.json({
      msg: "Login successful",
      token,
      user
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;