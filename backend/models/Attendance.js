import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: true,
  },
  punchInTime: {
    type: Date,
  },
  punchOutTime: {
    type: Date,
  },
  location: {
    latitude: Number,
    longitude: Number,
  },
  date: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

export default mongoose.model('Attendance', attendanceSchema);
