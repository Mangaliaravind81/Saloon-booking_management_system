const express = require('express');
const router = express.Router();
const Salon = require('../models/Salon');

// Haversine formula to compute distance between two sets of coordinates in kilometers
function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// GET /salons/all
router.get('/all', async (req, res) => {
  try {
    const salons = await Salon.find({});
    const formatted = salons.map(s => ({
      id: s._id.toString(),
      name: s.name,
      address: s.address,
      city: s.city,
      latitude: s.latitude,
      longitude: s.longitude
    }));
    res.status(200).json(formatted);
  } catch (error) {
    console.error("Get All Salons Error:", error);
    res.status(500).send("Server error");
  }
});

// GET /salons/nearby
router.get('/nearby', async (req, res) => {
  try {
    const lat = parseFloat(req.query.lat);
    const lng = parseFloat(req.query.lng);

    if (isNaN(lat) || isNaN(lng)) {
      return res.status(400).send("Latitude and Longitude query parameters are required");
    }

    const salons = await Salon.find({});
    const nearby = salons
      .map(s => {
        const distance = haversineDistance(lat, lng, s.latitude, s.longitude);
        return {
          id: s._id.toString(),
          name: s.name,
          address: s.address,
          city: s.city,
          latitude: s.latitude,
          longitude: s.longitude,
          distance
        };
      })
      .filter(s => s.distance < 10) // Match the 10km radius from the original native query
      .sort((a, b) => a.distance - b.distance);

    res.status(200).json(nearby);
  } catch (error) {
    console.error("Get Nearby Salons Error:", error);
    res.status(500).send("Server error");
  }
});

module.exports = router;
