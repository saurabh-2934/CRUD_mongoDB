const http = require("http");
require("dotenv").config();

const express = require("express");

const connectDB = require("./config/db");
const productRoutes = require("./routes/product");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();
app.use(express.json());

// Use product routes
app.use("/api", productRoutes);
const server = http.createServer(app);
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
