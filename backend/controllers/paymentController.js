import Payment from '../models/Payment.js';
import Receipt from '../models/Receipt.js';
import School from '../models/School.js';

export const createPayment = async (req, res) => {
  try {
    const { schoolId, employeeId, amount, paymentMode } = req.body;
    
    // Fetch school to get name for receipt
    const school = await School.findById(schoolId);
    const schoolName = school ? school.name : 'Unknown School';

    // Generate simple receipt number
    const receiptNumber = `REC-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const payment = new Payment({
      schoolId,
      employeeId,
      amount,
      paymentMode,
      receiptNumber
    });

    await payment.save();

    const receipt = new Receipt({
      paymentId: payment._id,
      receiptNumber,
      schoolName,
      amount,
      paymentMode,
      details: `Payment of ${amount} received via ${paymentMode} from ${schoolName}`
    });
    await receipt.save();

    res.status(201).json({ payment, receipt });
  } catch (error) {
    res.status(500).json({ message: 'Error creating payment', error: error.message });
  }
};

export const getPayments = async (req, res) => {
  try {
    const { employeeId, schoolId } = req.query;
    let query = {};
    if (employeeId) query.employeeId = employeeId;
    if (schoolId) query.schoolId = schoolId;

    const payments = await Payment.find(query)
      .populate('schoolId', 'name address')
      .populate('employeeId', 'name email')
      .sort({ createdAt: -1 });
    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching payments', error: error.message });
  }
};
