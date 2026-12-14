import mongoose from 'mongoose';
import Visit from './models/Visit.js';
import dotenv from 'dotenv';
dotenv.config();

async function check() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const schoolId = '69bea85e384a0c5f218d915a';
    const visits = await Visit.find({ schoolId });
    console.log(`Visits for ${schoolId}: ${visits.length}`);
    visits.forEach((v, i) => {
      console.log(`${i+1}. Status: ${v.status}, Date: ${v.date.toISOString()}`);
    });
  } catch (err) {
    console.error(err);
  } finally {
    process.exit(0);
  }
}
check();
