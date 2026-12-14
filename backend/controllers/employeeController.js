import School from '../models/School.js';
import Visit from '../models/Visit.js';
import Order from '../models/Order.js';
import Payment from '../models/Payment.js';
import Attendance from '../models/Attendance.js';
import mongoose from 'mongoose';

export const getEmployeeStats = async (req, res) => {
  try {
    const { employeeId } = req.query;
    if (!employeeId || !mongoose.Types.ObjectId.isValid(employeeId)) {
      return res.status(400).json({ message: 'Valid employeeId is required' });
    }

    const objId = new mongoose.Types.ObjectId(employeeId);
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    // Party Assigned
    const assignedSchools = await School.countDocuments({ assignedEmployee: objId });
    
    // Total Visits
    const totalSchoolVisits = await Visit.countDocuments({ employeeId: objId, status: 'completed' });

    // Today's Visits
    const todayVisitsCount = await Visit.countDocuments({ 
      employeeId: objId, 
      status: 'completed',
      date: { $gte: todayStart }
    });

    // Orders Collected (Today)
    const todayOrdersCount = await Order.countDocuments({
      employeeId: objId,
      date: { $gte: todayStart }
    });

    // Payments Collected (Today)
    const todayPaymentsDocs = await Payment.find({
      employeeId: objId,
      date: { $gte: todayStart }
    });
    const todayPaymentsTotal = todayPaymentsDocs.reduce((sum, p) => sum + p.amount, 0);

    // Attendance Status
    const attendance = await Attendance.findOne({
      employeeId: objId,
      createdAt: { $gte: todayStart }
    }).sort({ createdAt: -1 });
    let attendanceStatus = 'Not Punched In';
    if (attendance) {
      if (attendance.punchOutTime) attendanceStatus = 'Punched Out';
      else attendanceStatus = 'Punched In';
    }

    // Unique Visits
    const uniqueVisitsAggregation = await Visit.aggregate([
      { $match: { employeeId: new mongoose.Types.ObjectId(employeeId), status: 'completed' } },
      { $group: { _id: '$schoolId' } },
      { $count: 'uniqueCount' }
    ]);
    const uniqueVisits = uniqueVisitsAggregation[0]?.uniqueCount || 0;

    // Analysis
    const completedVisits = totalSchoolVisits;
    const runningVisits = await Visit.countDocuments({ employeeId, status: 'started' });
    const pendingVisits = assignedSchools - uniqueVisits;

    res.status(200).json({
      assigned: {
        schools: assignedSchools,
        distributors: 0
      },
      today: {
        visits: todayVisitsCount,
        orders: todayOrdersCount,
        payments: todayPaymentsTotal,
        attendanceStatus
      },
      totalVisits: {
        schools: totalSchoolVisits,
        distributors: 0
      },
      uniqueVisits: {
        schools: uniqueVisits,
        distributors: 0
      },
      analysis: {
        scheduled: assignedSchools, 
        completed: completedVisits,
        running: runningVisits,
        pending: pendingVisits > 0 ? pendingVisits : 0
      }
    });

  } catch (error) {
    res.status(500).json({ message: 'Error fetching employee stats', error: error.message });
  }
};
