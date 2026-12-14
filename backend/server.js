import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import dns from 'dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Routes will be imported here
import authRoutes from './routes/authRoutes.js';
import schoolRoutes from './routes/schoolRoutes.js';
import visitRoutes from './routes/visitRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import attendanceRoutes from './routes/attendanceRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import employeeRoutes from './routes/employeeRoutes.js';
import productRoutes from './routes/productRoutes.js';
import { protect, adminOnly } from './middleware/authMiddleware.js';

app.use('/api/auth', authRoutes);
app.use('/api/employee', employeeRoutes);
app.use('/api/products', protect, productRoutes);
app.use('/api/schools', protect, schoolRoutes);
app.use('/api/visits', protect, visitRoutes);
app.use('/api/orders', protect, orderRoutes);
app.use('/api/payments', protect, paymentRoutes);
app.use('/api/attendance', protect, attendanceRoutes);
app.use('/api/admin', protect, adminOnly, adminRoutes);

// Connect database 
const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }
  return mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/udaan_olympiad');
};

const PORT = process.env.PORT || 5000;

// Auto-connect to DB in local dev and listen
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  connectDB().then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  }).catch((error) => console.error('MongoDB connection error:', error));
} else {
  // Connect to DB for serverless environment
  connectDB().then(() => console.log('Connected to MongoDB (Serverless)')).catch(console.error);
}

// Export the app for Vercel
export default app;
