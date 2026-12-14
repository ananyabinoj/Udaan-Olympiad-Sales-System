import mongoose from 'mongoose';

const visitSchema = new mongoose.Schema({
  schoolId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'School',
    required: true,
  },
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: true,
  },
  visitType: {
    type: String,
  },
  notes: {
    type: String,
  },
  contactPerson: {
    type: String, // Step 10
  },
  feedback: {
    type: String, // Step 10
  },
  nextStep: {
    type: String, // Step 10
  },
  outcome: {
    type: String, // Step 10 (Outcome)
  },
  latitude: {
    type: Number,
  },
  longitude: {
    type: Number,
  },
  photo: {
    type: String, // URL to the photo
  },
  status: {
    type: String,
    enum: ['started', 'completed'],
    default: 'started',
  },
  date: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

export default mongoose.model('Visit', visitSchema);
