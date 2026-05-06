require("dotenv").config();   // 🔥 MUST be FIRST LINE

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/products", productRoutes);

// DB connect
connectDB();

// server
app.listen(5000, () => {
    console.log("Server running on port 5000 🚀");
});