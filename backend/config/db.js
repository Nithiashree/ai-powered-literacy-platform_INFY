const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    console.error('⚠  Make sure MongoDB is running or update MONGO_URI in backend/.env');
    // Don't exit — allow server to stay up so you can see the message
  }
};

module.exports = connectDB;
