const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    const existingUser = await userModel.findOne({ email: email });

    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const user = await userModel.create({
      name: name,
      email: email,
      password: password,
      confirmPassword: confirmPassword,
      isAdmin: false,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY);

    res
      .status(201)
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .json({
        user: user,
        message: "Register successfully",
      });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const existingUser = await userModel.findOne({ email: email });

    if (!existingUser) {
      return res.status(404).json({ message: "Enter valid email" });
    }

    const verifyPassword = existingUser.password === password;

    if (!verifyPassword) {
      return res.status(401).json({ message: "Enter rigth password" });
    }

    const token = jwt.sign({ id: existingUser._id }, process.env.JWT_SECRET_KEY);

    res
      .status(201)
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .json({ user: existingUser, message: "Login successfull" });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

router.get("/user", async (req, res) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized token" });
    }
    const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const user = await userModel.findOne({ _id: decode.id });
    res.status(200).json({
      message: "Fetch successful",
      user,
    });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

module.exports = router;
