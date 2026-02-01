const express = require("express");

const router = express.Router();

const { getAllProducts } = require("../controllers/product.controller");
const { createProduct } = require("../controllers/product.controller");
const { getProductById } = require("../controllers/product.controller");
const { updateProductById } = require("../controllers/product.controller");
const { deleteProductById } = require("../controllers/product.controller");
router.use(express.json());

// Route to create a product
router.post("/products", createProduct);
// Route to get all products
router.get("/products", getAllProducts);
// Route to get a product by ID
router.get("/products/:id", getProductById);

// Route to update a product by ID
router.patch("/products/:id", updateProductById);

// Route to delete a product by ID
router.delete("/products/:id", deleteProductById);

module.exports = router;
