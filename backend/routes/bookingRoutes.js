const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// POST /api/bookings/add
router.post('/add', async (req, res) => {
  try {
    const { username, email, salonName, serviceName, seatNumber, date, slotTime } = req.body;
    
    if (!email) {
      return res.status(400).send("Email is required");
    }

    const newBooking = new Booking({
      username,
      email,
      salonName,
      serviceName,
      seatNumber,
      date,
      slotTime
    });

    const saved = await newBooking.save();
    const formatted = {
      id: saved._id.toString(),
      username: saved.username,
      email: saved.email,
      salonName: saved.salonName,
      serviceName: saved.serviceName,
      seatNumber: saved.seatNumber,
      date: saved.date,
      slotTime: saved.slotTime
    };

    res.status(201).json(formatted);
  } catch (error) {
    console.error("Add Booking Error:", error);
    res.status(500).send("Server error");
  }
});

// GET /api/bookings/all
router.get('/all', async (req, res) => {
  try {
    const bookings = await Booking.find({});
    const formatted = bookings.map(b => ({
      id: b._id.toString(),
      username: b.username,
      email: b.email,
      salonName: b.salonName,
      serviceName: b.serviceName,
      seatNumber: b.seatNumber,
      date: b.date,
      slotTime: b.slotTime
    }));
    res.status(200).json(formatted);
  } catch (error) {
    console.error("Get All Bookings Error:", error);
    res.status(500).send("Server error");
  }
});

module.exports = router;
