const { Veg, Nonveg } = require("./schema");
const Order = require("./OrderModel");
const Registration = require("./RegistrationModel");
const jwt = require("jsonwebtoken");

//
// ===================================
//             VEG
// ===================================
//
const fetchVegItems = async () => {
  return await Veg.find();
};

const addVegProduct = async (product) => {
  return await new Veg(product).save();
};

const addManyVegProducts = async (products) => {
  return await Veg.insertMany(products);
};

//
// ===================================
//            NON VEG
// ===================================
//
const fetchNonvegItems = async () => {
  return await Nonveg.find();
};

const addNonvegProduct = async (product) => {
  return await new Nonveg(product).save();
};

const addManyNonvegProducts = async (products) => {
  return await Nonveg.insertMany(products);
};

//
// ===================================
//             ORDERS
// ===================================
//
const saveOrder = async (orderData) => {
  return await new Order(orderData).save();
};

const fetchOrders = async () => {
  return await Order.find();
};

//
// ===================================
//            USER REGISTER
// ===================================
//
const saveUser = async (userData) => {
  return await new Registration(userData).save();
};

const fetchUsers = async () => {
  return await Registration.find();
};

//
// ===================================
//           LOGIN SERVICE (JWT)
// ===================================
//
const loginService = async (email, password) => {
  // 1. Check if user exists
  const user = await Registration.findOne({ email });

  if (!user) {
    return {
      status: false,
      message: "User not found",
    };
  }

  // 2. Compare password (plain text)
  if (password !== user.password) {
    return {
      status: false,
      message: "Invalid email or password",
    };
  }

  // 3. Generate JWT Token
  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
  );

  return {
    status: true,
    message: "Login successful",
    token,
    user,
  };
};

//
// ===================================
//           EXPORTS
// ===================================
//
module.exports = {
  fetchVegItems,
  addVegProduct,
  addManyVegProducts,
  fetchNonvegItems,
  addNonvegProduct,
  addManyNonvegProducts,
  saveOrder,
  fetchOrders,
  saveUser,
  fetchUsers,
  loginService,
};
