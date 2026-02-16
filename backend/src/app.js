const express = require("express");
const productRoutes = require("./router/product.routes");
const userRoutes = require("./router/user.routes");
const cartRoutes = require("./router/cart.routes");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({ credentials: true, origin: "http://192.168.1.100:5173" }));
app.use("/", productRoutes);
app.use("/auth", userRoutes);
app.use("/cart", cartRoutes);

module.exports = app;
