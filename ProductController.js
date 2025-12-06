const {
  fetchVegItems,
  fetchNonvegItems,
  addVegProduct,
  addNonvegProduct,
  addManyVegProducts,
  addManyNonvegProducts,
  saveOrder,
  fetchOrders,
  saveUser,
  fetchUsers,
  loginService
} = require("./service");


// ================= VEG =================
const getVegItems = async (req, res) => {
  try {
    const veg = await fetchVegItems();
    return res.json({ status: true, data: veg });
  } catch (err) {
    return res.status(500).json({ status: false, message: "Error fetching veg items" });
  }
};

const createVegProduct = async (req, res) => {
  try {
    const saved = await addVegProduct(req.body);
    return res.json({ status: true, message: "Veg product added", product: saved });
  } catch (err) {
    return res.status(500).json({ status: false, message: "Error adding veg product" });
  }
};

const createManyVeg = async (req, res) => {
  try {
    const saved = await addManyVegProducts(req.body);
    return res.json({ status: true, message: "Many veg items added", products: saved });
  } catch (err) {
    return res.status(500).json({ status: false, message: "Error adding many veg items" });
  }
};


// ================= NON-VEG =================
const getNonvegItems = async (req, res) => {
  try {
    const nonveg = await fetchNonvegItems();
    return res.json({ status: true, data: nonveg });
  } catch (err) {
    return res.status(500).json({ status: false, message: "Error fetching nonveg items" });
  }
};

const createNonvegProduct = async (req, res) => {
  try {
    const saved = await addNonvegProduct(req.body);
    return res.json({ status: true, message: "Nonveg product added", product: saved });
  } catch (err) {
    return res.status(500).json({ status: false, message: "Error adding nonveg product" });
  }
};

const createManyNonveg = async (req, res) => {
  try {
    const saved = await addManyNonvegProducts(req.body);
    return res.json({ status: true, message: "Many nonveg items added", products: saved });
  } catch (err) {
    return res.status(500).json({ status: false, message: "Error adding many nonveg items" });
  }
};


// ================= ORDERS =================
const placeOrder = async (req, res) => {
  try {
    const saved = await saveOrder(req.body);
    return res.json({ status: true, message: "Order placed successfully", order: saved });
  } catch (err) {
    return res.status(500).json({ status: false, message: "Error placing order" });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await fetchOrders();
    return res.json({ status: true, data: orders });
  } catch (err) {
    return res.status(500).json({ status: false, message: "Error fetching orders" });
  }
};


// ================= REGISTER USER =================
const registerUser = async (req, res) => {
  try {
    const saved = await saveUser(req.body);
    return res.json({ status: true, message: "User registered successfully", user: saved });
  } catch (err) {
    return res.status(500).json({ status: false, message: "Error registering user" });
  }
};


// ================= GET USERS =================
const getUsers = async (req, res) => {
  try {
    const users = await fetchUsers();
    return res.json({ status: true, data: users });
  } catch (err) {
    return res.status(500).json({ status: false, message: "Error fetching users" });
  }
};


// ================= LOGIN USER (JWT) =================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const response = await loginService(email, password);

    return res.json({
      status: response.status,
      message: response.message,
      token: response.token,
      user: response.user,
    });

  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Login failed",
      error: err.message,
    });
  }
};

module.exports = {
  getVegItems,
  createVegProduct,
  createManyVeg,
  getNonvegItems,
  createNonvegProduct,
  createManyNonveg,
  placeOrder,
  getOrders,
  registerUser,
  getUsers,
  loginUser,
};
