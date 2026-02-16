const express = require("express");
const router = express.Router();
const productModel = require("../models/product.model");

router.get("/product", async (req, res) => {
  const product = await productModel.find();
  res.status(200).json({ message: "product Fetch successfully", product: product });
});

module.exports = router;
