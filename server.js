const express = require("express");
const mongoose = require("mongoose");
const routes = require("./routes");
const cors = require("cors");
require("dotenv").config(); 

const app = express();
app.use(express.json());
app.use(cors());


mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");

    // Load routes
    app.use("/api/v1/products", routes);

    // Start Server
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running at: http://localhost:${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.log("❌ Mongo ERROR:", err);
  });
