import Product from "../model/product.js";
import csv from "csv-parser";
import streamifier from "streamifier";
import * as XLSX from "xlsx";

export const uploadProducts = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ msg: "No file uploaded ❗" });
        }

        const fileName = req.file.originalname.toLowerCase();
        let results = [];

        // ---------------------------
        // ✅ CSV FILE
        // ---------------------------
        if (fileName.endsWith(".csv")) {

            results = await new Promise((resolve, reject) => {
                const temp = [];

                streamifier
                    .createReadStream(req.file.buffer)
                    .pipe(csv())
                    .on("data", (data) => temp.push(data))
                    .on("end", () => resolve(temp))
                    .on("error", reject);
            });

        }

        // ---------------------------
        // ✅ EXCEL FILE
        // ---------------------------
        else if (fileName.endsWith(".xlsx") || fileName.endsWith(".xls")) {

            const workbook = XLSX.read(req.file.buffer, { type: "buffer" });
            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];

            results = XLSX.utils.sheet_to_json(sheet);
        }

        // ---------------------------
        // ❌ INVALID FORMAT
        // ---------------------------
        else {
            return res.status(400).json({
                msg: "Only CSV or Excel files allowed ❗"
            });
        }

        console.log("📊 Rows:", results.length);

        const validData = [];
        const errors = [];
        const duplicates = [];
        const seen = new Set();

        const clean = (val) => val?.toString().trim();

        for (let i = 0; i < results.length; i++) {

            const row = results[i];

            const normalized = {};
            Object.keys(row).forEach((key) => {
                normalized[key.toLowerCase().trim()] = row[key];
            });

            const product_id = clean(normalized.product_id || normalized["product id"]);
            const product_name = clean(normalized.product_name || normalized["product name"]);
            const category = clean(normalized.category);

            // ---------------------------
            // ❌ MISSING FIELDS
            // ---------------------------
            if (!product_id || !product_name || !category) {
                errors.push(
                    `Product "${product_name || 'Unknown'}" (ID: ${product_id || 'N/A'}) skipped due to missing required fields (product_id, product_name, category)`
                );
                continue;
            }

            // ---------------------------
            // ❌ DUPLICATE IN FILE
            // ---------------------------
            if (seen.has(product_id)) {
                duplicates.push(
                    `Product "${product_name}" (ID: ${product_id}) is duplicated inside uploaded file`
                );
                continue;
            }

            seen.add(product_id);

            // ---------------------------
            // ❌ ALREADY IN DB
            // ---------------------------
            const exists = await Product.findOne({ product_id });

            if (exists) {
                duplicates.push(
                    `Product "${product_name}" (ID: ${product_id}) already exists in database`
                );
                continue;
            }

            // ---------------------------
            // ✅ VALID DATA
            // ---------------------------
            validData.push({
                product_id,
                product_name,
                category,
                discounted_price: clean(normalized.discounted_price),
                actual_price: clean(normalized.actual_price),
                discount_percentage: clean(normalized.discount_percentage),
                rating: clean(normalized.rating),
                rating_count: clean(normalized.rating_count),
                about_product: clean(normalized.about_product),
                user_name: clean(normalized.user_name),
                review_title: clean(normalized.review_title),
                review_content: clean(normalized.review_content),
            });
        }

        // ---------------------------
        // INSERT INTO DB
        // ---------------------------
        if (validData.length > 0) {
            await Product.insertMany(validData);
        }

        // ---------------------------
        // RESPONSE
        // ---------------------------
        return res.json({
            msg: "Upload completed successfully ✅",

            summary: {
                inserted: validData.length,
                duplicates: duplicates.length,
                errors: errors.length
            },

            duplicateDetails: duplicates,
            errorDetails: errors,

            message: {
                insertedMsg: `${validData.length} new products inserted successfully`,
                duplicateMsg: `${duplicates.length} products already exist in database`,
                errorMsg: `${errors.length} rows had missing or invalid data`
            }
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error ❌" });
    }
};

// ✅ GET ALL PRODUCTS (for dashboard)
export const getProducts = async (req, res) => {
    try {

        const products = await Product.find({}).sort({ createdAt: -1 });

        return res.status(200).json(products);

    } catch (error) {
        console.log("GET PRODUCTS ERROR:", error);
        return res.status(500).json({
            msg: "Failed to fetch products ❌"
        });
    }
};