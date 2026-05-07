⭐ ReviewIQ – Analytics Suite (Backend)
📌 Project Overview

ReviewIQ backend is a REST API service for a Product Ratings & Review Analytics System.
It handles product data, customer reviews, file uploads, and analytics processing for the frontend dashboard.

This backend powers a React-based analytics dashboard.

🚀 Core Features
📦 Product Management (CRUD APIs)
⭐ Ratings & Reviews Handling
📊 Analytics Data Support for Dashboard
📤 CSV / Excel File Upload & Bulk Processing
☁️ Image Upload & Storage using Cloudinary
🔄 RESTful API Architecture
🛠️ Tech Stack
Node.js
Express.js
MongoDB (Mongoose)
Cloudinary (Image Storage)
Multer (File Upload Handling)
dotenv
CORS
📁 Project Structure

dynebackend/
│
├── config/
│   ├── cloudinary.js        # Cloudinary configuration
│   ├── db.js                # MongoDB connection setup
│
├── controllers/
│   ├── productController.js # Business logic (CRUD, upload, etc.)
│
├── model/
│   ├── product.js           # Mongoose Product Schema
│
├── routes/
│   ├── productRoutes.js     # API route definitions
│
├── app.js                   # Entry point (Express server)
├── .env
├── .gitignore
├── package.json
└── README.md

⚙️ Setup Instructions
1️⃣ Clone Repository
git clone <your-backend-repo-url>
cd dynebackend
2️⃣ Install Dependencies
npm install
3️⃣ Create .env File
PORT=5000
MONGO_URI=your_mongodb_connection_string

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
4️⃣ Run Server
npm start

Server will run at:

http://localhost:5000
📡 API Endpoints
📦 Product APIs
Method	Endpoint	Description
GET	/products/products	Get all products
GET	/products/:id	Get single product
POST	/products/upload	Upload CSV/Excel data
PUT	/products/:id	Update product
DELETE	/products/:id	Delete product
📤 File Upload Feature
Supports CSV / Excel file upload
Bulk product insertion into MongoDB
Data validation before storing
☁️ Cloudinary Integration

Used for:

Product image uploads
Secure cloud storage
Optimized image delivery via URL
🔗 Frontend Integration

This backend is connected to the ReviewIQ frontend dashboard for real-time analytics visualization.

🌐 Live Backend URL

👉 https://dynebackend-production.up.railway.app

🔐 Middleware
CORS enabled for frontend communication
JSON body parser enabled
Multer used for file handling
Environment-based configuration using dotenv
📊 System Capabilities
Scalable REST API structure
Bulk data processing support
Analytics-ready data model
Cloud-based image handling
Secure and modular backend design
👨‍💻 Developer Notes
Ensure MongoDB connection is active
Verify all .env variables before deployment
Add frontend domain in CORS if required
Railway deployment must include environment variables
⭐ Project Goal

To build a scalable backend system that supports product analytics, review management, and real-time dashboard insights.