import 'dotenv/config';
import mongoose from 'mongoose';
import { createApp } from './app.js';

const uri = process.env.MONGO_URI;
if (!uri) { console.error('Set MONGO_URI in the environment before starting the server.'); process.exit(1); }
try {
  await mongoose.connect(uri);
  const port = Number(process.env.PORT) || 5000;
  createApp().listen(port, '0.0.0.0', () => console.log(`Course Management API listening on port ${port}`));
} catch (error) { console.error('Could not connect to MongoDB:', error.message); process.exit(1); }
