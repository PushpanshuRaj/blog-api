const mongoose = require('mongoose');
const url = process.env.DATABASE_URL || 'mongodb://127.0.0.1:27017/blogAppDatabase';

const connectWithDb = async () => {
  try {
    await mongoose.connect(url, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('DB connected Successful');
  } catch (error) {
    console.error('Issue in DB Connection', error.message);
    throw error;
  }
};

module.exports = connectWithDb;
