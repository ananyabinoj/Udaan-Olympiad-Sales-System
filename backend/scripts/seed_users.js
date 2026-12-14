import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import Employee from '../models/Employee.js';
import School from '../models/School.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/olympiad_sales';

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Delete existing data
    await Employee.deleteMany({ email: { $in: ['gauravrarbat@gmail.com', 'ramon@intellect.com'] } });
    await School.deleteMany({});

    const salt = await bcrypt.genSalt(10);
    const adminPass = await bcrypt.hash('gaurav55', salt);
    const empPass = await bcrypt.hash('ramon123', salt);

    const admin = await Employee.create({
      name: 'Gaurav Arbat',
      email: 'gauravrarbat@gmail.com',
      password: adminPass,
      role: 'admin'
    });

    const employee = await Employee.create({
      name: 'Ramon',
      email: 'ramon@intellect.com',
      password: empPass,
      role: 'field_employee',
      assignedRegion: 'Pune Hub'
    });

    // Seed Schools
    const school1 = await School.create({
      name: "St. Mary's Convent School",
      address: "M.G. Road, Camp, Pune",
      board: "CBSE",
      category: "Private",
      contactPerson: "Sister Maria",
      mobile: "9876543210",
      assignedEmployee: employee._id
    });

    const school2 = await School.create({
      name: "Oakridge International School",
      address: "Bavdhan, Pune",
      board: "IB",
      category: "Premium",
      contactPerson: "Mr. Sharma",
      mobile: "9123456789",
      assignedEmployee: employee._id
    });

    console.log('Test accounts created successfully:');
    console.log(`Admin - ID: ${admin.email}, Pass: gaurav55`);
    console.log(`Employee - ID: ${employee.email}, Pass: ramon123`);
    console.log(`Schools created: ${school1.name} and ${school2.name}`);

    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seedData();
