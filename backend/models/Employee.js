import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['admin', 'field_employee'],
    default: 'field_employee',
  },
  assignedRegion: {
    type: String,
  },
  photoUrl: {
    type: String,
  },
}, { timestamps: true });

export default mongoose.model('Employee', employeeSchema);
