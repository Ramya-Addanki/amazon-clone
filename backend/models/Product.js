const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  sizes: [String],
  image: String
});

module.exports = mongoose.model("Product", ProductSchema);