const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: Number,
    rating: Number,
    category: String,
    brand: String,
    discount_in_percentage: Number,
  },
  {
    timestamps: true,
    collection: "product", // 👈 VERY IMPORTANT
  },
);

module.exports = mongoose.model("Product", productSchema);
