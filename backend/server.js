// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");

// dotenv.config();
// connectDB();

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/api/auth", require("./routes/auth"));
// app.use("/api/products", require("./routes/products"));

// app.listen(5000, () => console.log("Server running"));

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// ✅ Test Route (VERY IMPORTANT)
app.get("/", (req, res) => {
  res.send("API Working");
});

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));

// Server start
app.listen(5000, () => console.log("Server running"));