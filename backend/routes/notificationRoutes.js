const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');

// POST /api/notifications/add
router.post('/add', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).send("Message is required");
    }

    const newNotification = new Notification({
      message,
      createdAt: new Date()
    });

    const saved = await newNotification.save();
    const formatted = {
      id: saved._id.toString(),
      message: saved.message,
      createdAt: saved.createdAt
    };

    res.status(201).json(formatted);
  } catch (error) {
    console.error("Add Notification Error:", error);
    res.status(500).send("Server error");
  }
});

// GET /api/notifications/all
router.get('/all', async (req, res) => {
  try {
    const notifications = await Notification.find({}).sort({ createdAt: -1 });
    const formatted = notifications.map(n => ({
      id: n._id.toString(),
      message: n.message,
      createdAt: n.createdAt
    }));
    res.status(200).json(formatted);
  } catch (error) {
    console.error("Get All Notifications Error:", error);
    res.status(500).send("Server error");
  }
});

module.exports = router;
