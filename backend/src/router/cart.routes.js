const express = require("express");
const router = express.Router();
const cartModel = require("../models/cart.model");
const verifyUser = require("./../middleware/verify.middleware");

router.post("/add-product", verifyUser, async (req, res) => {
  const { productId } = req.body;

  try {
    const cart = await cartModel.findOne({ user_id: req.userId });

    if (!cart) {
      const newCart = await cartModel.create({
        user_id: req.userId,
        products: [{ product: productId, quantity: 1 }],
      });

      await newCart.populate("products.product");

      return res.status(201).json({ cart: newCart, message: "Item added to cart" });
    }

    const existingProduct = cart.products.find((item) => item.product.toString() === productId);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.products.push({ product: productId, quantity: 1 });
    }

    await cart.save();

    await cart.populate("products.product");

    res.status(201).json({
      cart: cart,
      message: "Product added to cart ",
    });
  } catch (error) {
    return res.status(409).json({ message: "Internal server error" });
  }
});

router.get("/get-product", verifyUser, async (req, res) => {
  try {
    const cart = await cartModel
      .findOne({ user_id: req.userId })
      .populate("products.product")
      .lean();

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    res.status(200).json({ cart: cart, message: "Fetched Product" });
  } catch (error) {
    res.status(500).json({ message: "Error fetching cart" });
  }
});

router.delete("/remove-item/:productId", verifyUser, async (req, res) => {
  try {
    const productId = req.params.productId;

    const cart = await cartModel
      .findOneAndUpdate(
        { user_id: req.userId },
        { $pull: { products: { _id: productId } } },
        { new: true },
      )
      .populate("products.product")
      .lean();

    res.status(200).json({
      message: "Item removed",
      cart: cart,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.patch("/increaseQuantity/:objectId", verifyUser, async (req, res) => {
  try {
    const objectId = req.params.objectId;

    const cart = await cartModel
      .findOneAndUpdate(
        { user_id: req.userId, "products._id": objectId },
        { $inc: { "products.$.quantity": 1 } },
        { new: true },
      )
      .populate("products.product")
      .lean();

    res.status(201).json({ message: "Quantity increses", cart: cart });
  } catch (error) {
    res.status(409).json({ message: "Internal server error" });
  }
});

router.patch("/decreaseQuantity/:objectId", verifyUser, async (req, res) => {
  try {
    const objectId = req.params.objectId;

    const cart = await cartModel
      .findOneAndUpdate(
        { user_id: req.userId, "products._id": objectId, "products.quantity": { $gt: 1 } },
        { $inc: { "products.$.quantity": -1 } },
        { new: true },
      )
      .populate("products.product");

    res.status(201).json({ message: "Qunatity decrese", cart: cart });
  } catch (error) {
    res.status(409).json({ message: "Internal server error" });
  }
});

module.exports = router;
