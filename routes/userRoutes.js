const express = require("express");
const multer = require("multer");

const User = require("../models/User");
const protect = require("../middleware/authMiddleware");

const router = express.Router();


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });



router.post("/users", protect, upload.single("photo"), async (req, res) => {
  try {
    const { name, email, username } = req.body;

    const user = await User.create({
      name,
      email,
      username,
      photo: req.file ? req.file.filename : null
    });

    res.json({
      success: true,
      message: " User Created Successfully",
      user
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
});



router.get("/users", protect, async (req, res) => {
  const users = await User.find();

  res.json({
    success: true,
    users
  });
});



router.get("/users/:id", protect, async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.json({
      success: false,
      message: "User not found"
    });
  }

  res.json({
    success: true,
    user
  });
});



router.put("/users/:id", protect, async (req, res) => {
  const updatedUser = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json({
    success: true,
    message: " User Updated Successfully",
    updatedUser
  });
});



router.delete("/users/:id", protect, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);

  res.json({
    success: true,
    message: " User Deleted Successfully"
  });
});

module.exports = router;
