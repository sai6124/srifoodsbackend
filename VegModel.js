const mongoose = require("mongoose");
const ProductSchema = require("./ProductSchema");

const Veg = mongoose.model("Veg", ProductSchema);

module.exports = Veg;
