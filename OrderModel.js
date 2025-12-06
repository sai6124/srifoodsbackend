const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  items: [
    {
      id: { type: Number, required: true },
      name: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true },
      image: { type: String, default: "" },
      description: { type: String, default: "" },
    }
  ],

  totalAmount: { type: Number, required: true },
  discountPercent: { type: Number, default: 0 },
  discountAmount: { type: Number, default: 0 },
  gst: { type: Number, required: true },
  netAmount: { type: Number, required: true },

  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Order", OrderSchema);
