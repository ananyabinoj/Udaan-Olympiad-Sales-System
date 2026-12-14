import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Attendance from '../models/Attendance.js';
import Employee from '../models/Employee.js';

dotenv.config();

const debugAttendance = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/olympiad_sales');
    const ramon = await Employee.findOne({ email: 'ramon@intellect.com' });
    if (!ramon) {
      console.log('Ramon not found');
      process.exit(0);
    }
    
    console.log('Ramon ID:', ramon._id);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const attendances = await Attendance.find({ 
      employeeId: ramon._id,
      date: { $gte: today }
    });
    
    console.log('Attendance records for Ramon today:', JSON.stringify(attendances, null, 2));
    
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

debugAttendance();
