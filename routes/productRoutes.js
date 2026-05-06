const express = require("express");
const router = express.Router();

const multer = require("multer");
const upload = multer({
    storage: multer.memoryStorage(),
});

// controller import
const { uploadProducts, getProducts } = require("../controllers/productController");

// 🚀 upload endpoint
router.post("/upload", upload.single("file"), uploadProducts);
router.get("/products", getProducts)

module.exports = router;