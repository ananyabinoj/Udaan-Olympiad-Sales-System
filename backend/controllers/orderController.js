import Order from '../models/Order.js';

export const createOrder = async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const { employeeId, schoolId } = req.query;
    let query = {};
    if (employeeId) query.employeeId = employeeId;
    if (schoolId) query.schoolId = schoolId;

    const orders = await Order.find(query)
      .populate('schoolId', 'name address')
      .populate('employeeId', 'name email')
      .sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error: error.message });
  }
};
