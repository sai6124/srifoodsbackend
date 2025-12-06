const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String, default: "" },  // FIXED
    price: { type: Number, required: true },
    image: { type: String, default: "" }
});

// Create models for 2 separate collections
const Veg = mongoose.model("Veg", ProductSchema);
const Nonveg = mongoose.model("Nonveg", ProductSchema);

module.exports = { Veg, Nonveg };
