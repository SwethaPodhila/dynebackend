import cloudinary from "../config/cloudinary.js";
import Product from "../model/product.js";
import csv from "csv-parser";
import streamifier from "streamifier";

// Upload + process CSV
export const uploadProducts = async (req, res) => {
    try {
        console.log("📥 File received from frontend");

        if (!req.file) {
            console.log("❌ No file uploaded");
            return res.status(400).json({
                message: "No file uploaded",
            });
        }

        let results = [];
        let duplicates = [];

        const uploadStream = cloudinary.uploader.upload_stream(
            { resource_type: "raw", folder: "csv_files" },
            (error, result) => {

                if (error) {
                    console.log("❌ Cloudinary Error:", error);
                    return res.status(500).json({
                        message: "Cloudinary upload failed",
                    });
                }

                console.log("☁️ Cloudinary Upload Success");

                streamifier
                    .createReadStream(req.file.buffer)
                    .pipe(csv())
                    .on("data", (data) => results.push(data))
                    .on("end", async () => {

                        console.log("📊 CSV Parsed Rows:", results.length);

                        let insertedCount = 0;

                        for (let row of results) {
                            try {
                                const exists = await Product.findOne({
                                    product_id: row.product_id,
                                    product_name: row.product_name,
                                });

                                if (exists) {
                                  //  console.log("⚠️ Duplicate:", row.product_id);
                                    duplicates.push(row.product_id);
                                    continue;
                                }

                                await Product.create(row);
                                insertedCount++;

                            } catch (err) {
                                console.log("❌ Insert Error:", err.message);
                                duplicates.push(row.product_id);
                            }
                        }

                        console.log("✅ Inserted:", insertedCount);
                        console.log("⚠️ Duplicates:", duplicates.length);

                        return res.status(200).json({
                            message: "File processed successfully",
                            insertedCount,
                            duplicateCount: duplicates.length,
                            duplicates,
                            cloudinaryUrl: result.secure_url,
                        });
                    });
            }
        );

        streamifier.createReadStream(req.file.buffer).pipe(uploadStream);

    } catch (error) {
        console.log("❌ Server Error:", error);
        res.status(500).json({
            message: "Server error",
        });
    }
};