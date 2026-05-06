const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        product_id: {
            type: String,
            required: true,
            index: true
        },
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


module.exports = mongoose.model("Product", productSchema);