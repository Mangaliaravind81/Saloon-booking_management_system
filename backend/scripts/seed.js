require('dotenv').config();
const mongoose = require('mongoose');
const Salon = require('../models/Salon');

const salonsData = [
  { name: "Jawed Habib Hair & Beauty Rajam", address: "Srikakulam road, Rajam", city: "Rajam", latitude: 18.5903, longitude: 83.3980 },
  { name: "Naturals Salon", address: "1st Floor, DSL Complex, Srikakulam-Rajam Rd, opposite Axis Bank", city: "Rajam", latitude: 18.5898, longitude: 83.4012 },
  { name: "Charishma beauty & Spa", address: "Dr.no:-5-567, Palakonda Rd, beside apsara theatre", city: "Rajam", latitude: 18.5930, longitude: 83.4035 },
  { name: "Shine Beauty Parlour", address: "Opposite Satya complex, Palakonda - Rajam Rd, near JJ Innotel", city: "Rajam", latitude: 18.5950, longitude: 83.4020 },
  { name: "BLACK BRAND UNISEX FAMILY SALON & SPA", address: "1st floor, Surya durga complex, Karur vysya bank, opposite axis bank", city: "Rajam", latitude: 18.5910, longitude: 83.4005 },
  { name: "New trends salon & Tattoo", address: "Palakonda - Rajam Rd, opposite satya complex, near JJ innotel", city: "Rajam", latitude: 18.5945, longitude: 83.4015 },
  { name: "Anusri beauty parlour", address: "Mondi veedhi", city: "Rajam", latitude: 18.5920, longitude: 83.3990 },
  { name: "Sai Salon And Spa", address: "5-47, Bobbili-Parvathipuram Rd", city: "Rajam", latitude: 18.5960, longitude: 83.4000 },
  { name: "SAI SAHAJA EMPORIUM", address: "OPP:APASARA THEATER, BESIDES KOTAK MAHENDRA BANK", city: "Rajam", latitude: 18.5932, longitude: 83.4030 },
  { name: "Anil Saloon Hair Style And Spa", address: "FM26+WQ6", city: "Rajam", latitude: 18.5905, longitude: 83.3995 },
  { name: "Shree Mamatha", address: "FM25+58Q", city: "Rajam", latitude: 18.5915, longitude: 83.3985 },
  { name: "Balaji Styles Saloon", address: "Rajam", city: "Rajam", latitude: 18.5900, longitude: 83.4000 },
  { name: "SVR Hairstyles", address: "Opp. Subbarao Street, Rajam", city: "Rajam", latitude: 18.5907, longitude: 83.4009 },
  { name: "Lakme Salon Rajam", address: "RTC Complex Road, Rajam", city: "Rajam", latitude: 18.5912, longitude: 83.4018 },
  { name: "VLCC Salon & Wellness", address: "Beside Reliance Trends, Rajam", city: "Rajam", latitude: 18.5895, longitude: 83.4025 },
  { name: "Trends Gents Parlour", address: "Near Gandhi Statue, Rajam", city: "Rajam", latitude: 18.5887, longitude: 83.4003 },
  { name: "Sri Sai Beauty Parlour", address: "Market Street, Rajam", city: "Rajam", latitude: 18.5908, longitude: 83.3998 },
  { name: "Glow Beauty Hub", address: "Railway Station Road, Rajam", city: "Rajam", latitude: 18.5935, longitude: 83.4010 },
  { name: "Classic Men's Parlour", address: "Opp RTC Bus Stand, Rajam", city: "Rajam", latitude: 18.5928, longitude: 83.3992 },
  { name: "Sri Venkateswara Beauty Parlour", address: "Old Bus Stand Road, Rajam", city: "Rajam", latitude: 18.5916, longitude: 83.3980 }
];

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/instabookr';

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB.');

    // Clear existing salons
    console.log('Clearing existing salons...');
    await Salon.deleteMany({});
    console.log('Salons cleared.');

    // Seed salons
    console.log('Seeding salons...');
    const result = await Salon.insertMany(salonsData);
    console.log(`Successfully seeded ${result.length} salons.`);

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
    console.log('MongoDB connection closed.');
  }
}

seedDatabase();
