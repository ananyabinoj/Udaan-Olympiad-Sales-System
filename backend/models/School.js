import mongoose from 'mongoose';

const schoolSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  board: {
    type: String,
  },
  category: {
    type: String,
  },
  contactPerson: {
    type: String,
  },
  mobile: {
    type: String,
  },
  assignedEmployee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: false,
  },
}, { timestamps: true });

export default mongoose.model('School', schoolSchema);
