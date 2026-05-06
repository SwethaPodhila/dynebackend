const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        product_id: String,
        product_name: String,
        category: String,
        discounted_price: String,
        actual_price: String,
        discount_percentage: String,
        rating: String,
        rating_count: String,
        about_product: String,
        user_name: String,
        review_title: String,
        review_content: String,
    },
    { timestamps: true }
);

// IMPORTANT: prevent duplicates
productSchema.index(
    { product_id: 1, product_name: 1 },
    { unique: true }
);

module.exports = mongoose.model("Product", productSchema);
