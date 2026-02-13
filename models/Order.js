const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  products: Array,
  amount: Number,
  address: Object,
  status: { type: String, default: "pending" },
});

module.exports = mongoose.model("Order", orderSchema);
