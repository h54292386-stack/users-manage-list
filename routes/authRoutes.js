const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Admin = require("../models/Admin");

const router = express.Router();



router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const adminExists = await Admin.findOne({ email });

    if (adminExists) {
      return res.json({
        success: false,
        message: "Admin already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      email,
      password: hashedPassword
    });

    res.json({
      success: true,
      message: "Admin Registered Successfully",
      admin
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
});



router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.json({
        success: false,
        message: "Invalid Email"
      });
    }

    const matchPassword = await bcrypt.compare(password, admin.password);

    if (!matchPassword) {
      return res.json({
        success: false,
        message: "Invalid Password"
      });
    }

    
    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      message: "Login Successful",
      token
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;


