const mongoose = require('mongoose');
require('dotenv').config({ quiet: true });

async function connectDatabase(uri = process.env.MONGODB_URI) {
  if (!uri) throw new Error('Set MONGODB_URI in .env or the environment.');
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  console.log('MongoDB connected.');
}

module.exports = { connectDatabase };