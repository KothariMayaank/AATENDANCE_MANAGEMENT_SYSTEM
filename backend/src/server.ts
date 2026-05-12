import app from './app';
import connectDB from './config/db';
import dotenv from 'dotenv';
import { MongoMemoryServer } from 'mongodb-memory-server';

dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

const startServer = async () => {
  let connected = false;

  if (MONGODB_URI) {
    console.log(`Attempting to connect to MONGODB_URI...`);
    try {
      // We need to modify connectDB to NOT exit the process on failure if we want a fallback
      // Or just try here directly.
      const mongoose = (await import('mongoose')).default;
      await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
      console.log('Connected to provided MongoDB URI');
      connected = true;
    } catch (error) {
      console.error('Failed to connect to provided MongoDB URI. Falling back to Memory Server...');
    }
  }

  if (!connected) {
    console.log('Starting MongoMemoryServer...');
    try {
      const mongoServer = await MongoMemoryServer.create();
      const uri = mongoServer.getUri();
      const mongoose = (await import('mongoose')).default;
      await mongoose.connect(uri);
      console.log(`MongoMemoryServer started at ${uri}`);
    } catch (error) {
      console.error('Failed to start MongoMemoryServer:', error);
      process.exit(1);
    }
  }

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
