const express = require('express');
const router = express.Router();
const User = require('../models/User');

// POST /api/user/register
router.post('/register', async (req, res) => {
  try {
    const username = (req.body.username || '').trim();
    const email    = (req.body.email    || '').trim().toLowerCase();
    const password = (req.body.password || '').trim();

    if (!username || !email || !password) {
      return res.status(400).send("All fields are required");
    }

    // Check if email already exists
    const existEmail = await User.findOne({ email });
    if (existEmail) {
      return res.status(400).send("Email already exists");
    }

    // Check if username already exists
    const existUsername = await User.findOne({ username });
    if (existUsername) {
      return res.status(400).send("Username already exists");
    }

    const newUser = new User({ username, email, password });
    await newUser.save();
    res.status(200).send("Registration done successfully");
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).send("Server error");
  }
});

// POST /api/user/login
router.post('/login', async (req, res) => {
  try {
    const username = (req.body.username || '').trim();
    const password = (req.body.password || '').trim();

    if (!username || !password) {
      return res.status(400).send("Username and password are required");
    }

    const existUser = await User.findOne({ username });
    if (!existUser) {
      return res.status(401).send("No account found with that username");
    }
    if (existUser.password !== password) {
      return res.status(401).send("Incorrect password");
    }
    return res.status(200).send("Login successful");
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).send("Server error");
  }
});

// GET /api/user/user-by-username/:username
router.get('/user-by-username/:username', async (req, res) => {
  try {
    const existUser = await User.findOne({ username: req.params.username });
    if (!existUser) {
      return res.status(404).send("User not found");
    }
    // Return user details without password
    const userObj = existUser.toObject();
    delete userObj.password;
    res.status(200).json(userObj);
  } catch (error) {
    console.error("Get User Error:", error);
    res.status(500).send("Server error");
  }
});

// POST /api/user/change-password
router.post('/change-password', async (req, res) => {
  try {
    const { username, oldPassword, newPassword } = req.body;
    const existUser = await User.findOne({ username });
    if (!existUser) {
      return res.status(400).send("User not found");
    }
    if (existUser.password !== oldPassword) {
      return res.status(400).send("Old password incorrect");
    }
    existUser.password = newPassword;
    await existUser.save();
    res.status(200).send("Password changed successfully");
  } catch (error) {
    console.error("Change Password Error:", error);
    res.status(500).send("Server error");
  }
});

module.exports = router;
