import mongoose from 'mongoose';

const receiptSchema = new mongoose.Schema({
  paymentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Payment',
    required: true,
  },
  receiptNumber: {
    type: String, // REC-xxx
  },
  schoolName: {
    type: String,
  },
  amount: {
    type: Number,
  },
  paymentMode: {
    type: String,
  },
  details: {
    type: String,
  },
  generatedAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

export default mongoose.model('Receipt', receiptSchema);
