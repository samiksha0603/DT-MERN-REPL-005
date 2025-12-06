const mongoose = require("mongoose");

const PropertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  type: { type: String, required: true },
  bhk: { type: Number, required: true },
  images: [String],
  status: { type: String, default: "Available" },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
});

module.exports = mongoose.model("Property", PropertySchema);
