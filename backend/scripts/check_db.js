import mongoose from 'mongoose';
import dotenv from 'dotenv';
import School from '../models/School.js';
import Employee from '../models/Employee.js';
import Visit from '../models/Visit.js';
import Attendance from '../models/Attendance.js';

dotenv.config();

const checkData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/olympiad_sales');
    const schools = await School.find();
    const employees = await Employee.find();
    const visits = await Visit.find();
    const attendances = await Attendance.find();
    
    console.log('--- DATABASE CHECK ---');
    console.log('Schools Count:', schools.length);
    console.log('Employees Count:', employees.length);
    console.log('Visits Count:', visits.length);
    console.log('Attendance Count:', attendances.length);
    
    if (schools.length > 0) {
      console.log('First School ID:', schools[0]._id);
    }
    
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

checkData();
