const mongoose = require("mongoose");
const ProductSchema = require("./ProductSchema");

const Nonveg = mongoose.model("Nonveg", ProductSchema);

module.exports = Nonveg;
