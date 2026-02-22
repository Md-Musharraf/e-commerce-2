const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const verifyUser = require("./../middleware/verify.middleware");
const transporter = require("../config/mail");
const redisClient = require("../config/redis");
const generateOtp = require("../utils/generateOtp");
const bcrypt = require("bcrypt");

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // check password match
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords don't match" });
    }

    // check existing user
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await userModel.create({
      name,
      email,
      password: hashedPassword,
      isAdmin: false,
    });

    // create token with expiry
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, { expiresIn: "7d" });

    const { password: _, ...safeUser } = user.toObject();

    res
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .status(201)
      .json({
        user: safeUser,
        message: "Register successfully",
      });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await userModel.findOne({ email: email });

    if (!existingUser) {
      return res.status(404).json({ message: "Enter valid email" });
    }

    const verifyPassword = await bcrypt.compare(password, existingUser.password);

    if (!verifyPassword) {
      return res.status(401).json({ message: "Enter rigth password" });
    }

    const token = jwt.sign({ id: existingUser._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });

    const { password: _, ...safeUser } = existingUser.toObject();

    res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .json({ user: safeUser, message: "Login successfull" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/user", verifyUser, async (req, res) => {
  try {
    const user = await userModel.findOne({ _id: req.userId });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const { password: _, ...safeUser } = user.toObject();

    res.status(200).json({
      message: "Fetch successful",
      user: safeUser,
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

router.post("/generate-otp", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const otp = generateOtp();

    await redisClient.set(`otp:${email}`, otp, { EX: 300 });

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Password reset OTP",
      text: `Your OTP is ${otp}. Valid for 5 minutes`,
    });

    res.status(200).json({ message: "OTP sent", email: email });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/verify-otp", async (req, res) => {
  try {
    const { email } = req.body;
    const userOtp = req.body.otp;

    const storedOtp = await redisClient.get(`otp:${email}`);

    if (!storedOtp) {
      return res.status(400).json({ message: "Otp expired" });
    }

    console.log(userOtp.toString(), storedOtp);

    if (storedOtp !== userOtp.toString()) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    const tempToken = jwt.sign({ email }, process.env.JWT_SECRET_KEY, { expiresIn: "10m" });

    await redisClient.del(`otp:${email}`);

    res
      .cookie("tempToken", tempToken, {
        httpOnly: true,
        secure: false, // production me true
        maxAge: 10 * 60 * 1000,
        sameSite: "lax",
      })
      .status(200)
      .json({ message: "Request successful" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch("/update-password", async (req, res) => {
  try {
    const tempToken = req.cookies?.tempToken;
    const { password, confirmPassword } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Password don't match" });
    }

    if (!tempToken) {
      return res.status(401).json({ message: "Unauthorize token" });
    }

    let decode;
    try {
      decode = jwt.verify(tempToken, process.env.JWT_SECRET_KEY);
    } catch {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.findOneAndUpdate(
      { email: decode.email },
      { password: hashedPassword },
      { new: true },
    );

    const { password: _, ...safeUser } = user.toObject();

    res.clearCookie("tempToken");

    res.status(200).json({ user: safeUser, message: "Password changed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
