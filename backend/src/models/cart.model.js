const mongoose = require("mongoose");
const user = require("../models/user.model");
const product = require("../models/product.model");

const cartSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "user", require: true },
    products: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "product", require: true },
        quantity: { type: Number, default: 1 },
      },
    ],
  },
  { timestamps: true },
);

const cartModel = mongoose.model("cart", cartSchema);

module.exports = cartModel;
