const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true },
  salonName: { type: String, required: true },
  serviceName: { type: String, required: true },
  seatNumber: { type: String, required: true },
  date: { type: String, required: true },
  slotTime: { type: String, required: true }
});

module.exports = mongoose.model('Booking', bookingSchema);
