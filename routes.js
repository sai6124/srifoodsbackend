const express = require("express");
const controller = require("./ProductController");
const authMiddleware = require("./authMiddleware");

const router = express.Router();

// ================= PUBLIC ROUTES =================
router.post("/login", controller.loginUser);
router.post("/register", controller.registerUser);

// ================= PROTECT EVERYTHING BELOW =================
router.use(authMiddleware);

// ================= PROTECTED ROUTES =================
// VEG
router.get("/getVeg", controller.getVegItems);

// NON-VEG
router.get("/getNonveg", controller.getNonvegItems);

// ORDERS
router.get("/getOrders", controller.getOrders);
router.post("/placeOrder", controller.placeOrder);

// ADD VEG / NON VEG
router.post("/addVeg", controller.createVegProduct);
router.post("/addVeg/many", controller.createManyVeg);

router.post("/addNonveg", controller.createNonvegProduct);
router.post("/addNonveg/many", controller.createManyNonveg);

module.exports = router;
