import School from '../models/School.js';
import Visit from '../models/Visit.js';
import Order from '../models/Order.js';
import Payment from '../models/Payment.js';
import Attendance from '../models/Attendance.js';
import Employee from '../models/Employee.js';
import bcrypt from 'bcrypt';

export const getDashboardStats = async (req, res) => {
  try {
    const totalSchools = await School.countDocuments();
    const totalVisits = await Visit.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalEmployees = await Employee.countDocuments({ role: 'field_employee' });
    
    const payments = await Payment.find();
    const totalPayments = payments.reduce((sum, p) => sum + p.amount, 0);

    // Employee performance aggregation
    const employeePerformance = await Employee.aggregate([
      { $match: { role: 'field_employee' } },
      {
        $lookup: {
          from: 'schools',
          localField: '_id',
          foreignField: 'assignedEmployee',
          as: 'schools'
        }
      },
      {
        $lookup: {
          from: 'orders',
          localField: '_id',
          foreignField: 'employeeId',
          as: 'orders'
        }
      },
      {
        $lookup: {
          from: 'payments',
          localField: '_id',
          foreignField: 'employeeId',
          as: 'payments'
        }
      },
      {
        $project: {
          name: 1,
          email: 1,
          assignedRegion: 1,
          schoolCount: { $size: '$schools' },
          orderCount: { $size: '$orders' },
          paymentTotal: { $sum: '$payments.amount' }
        }
      }
    ]);

    res.status(200).json({
      totalSchools,
      totalVisits,
      totalOrders,
      totalPayments,
      totalEmployees,
      totalRevenue: totalPayments,
      employeePerformance
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
};

export const getEmployees = async (req, res) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const employees = await Employee.find({ role: 'field_employee' }).select('-password');
    
    // Enrich with real-time status
    const enrichedEmployees = await Promise.all(employees.map(async (emp) => {
      // Latest Attendance Today
      const attendance = await Attendance.findOne({
        employeeId: emp._id,
        createdAt: { $gte: todayStart }
      }).sort({ createdAt: -1 });

      // Active Visit (Started but not completed)
      const activeVisit = await Visit.findOne({
        employeeId: emp._id,
        status: 'started'
      }).populate('schoolId', 'name address').sort({ createdAt: -1 });

      let status = 'Offline';
      let location = null;
      let currentTask = 'Standby';

      if (attendance) {
        if (attendance.punchOutTime) {
          status = 'Duty Ended';
          location = attendance.location;
        } else {
          status = 'On Duty';
          location = attendance.location;
        }
      }

      if (activeVisit) {
        status = 'In Live Session';
        currentTask = `Visiting: ${activeVisit.schoolId?.name}`;
        location = { latitude: activeVisit.latitude, longitude: activeVisit.longitude };
      }

      return {
        ...emp.toObject(),
        realTime: {
          status,
          currentTask,
          lastLocation: location,
          punchInTime: attendance?.punchInTime,
          punchOutTime: attendance?.punchOutTime
        }
      };
    }));

    res.status(200).json(enrichedEmployees);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching employees', error: error.message });
  }
};

export const createEmployeeAdmin = async (req, res) => {
  try {
    const { name, email, password, assignedRegion, role } = req.body;
    
    const userExists = await Employee.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'Employee already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const employee = await Employee.create({
      name,
      email,
      password: hashedPassword,
      assignedRegion,
      role: role || 'field_employee'
    });

    res.status(201).json({ message: 'Employee created', employeeId: employee._id });
  } catch (error) {
    res.status(500).json({ message: 'Error creating employee', error: error.message });
  }
};

export const updateEmployeeAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, assignedRegion } = req.body;
    
    const employee = await Employee.findById(id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    if (name) employee.name = name;
    if (email) employee.email = email;
    if (assignedRegion) employee.assignedRegion = assignedRegion;
    
    if (password) {
      const salt = await bcrypt.genSalt(10);
      employee.password = await bcrypt.hash(password, salt);
    }

    await employee.save();
    res.status(200).json({ message: 'Employee updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating employee', error: error.message });
  }
};

export const deleteEmployeeAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    await Employee.findByIdAndDelete(id);
    res.status(200).json({ message: 'Employee deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting employee', error: error.message });
  }
};
export const getVisitsAdmin = async (req, res) => {
  try {
    const visits = await Visit.find()
      .populate('employeeId', 'name email role')
      .populate('schoolId', 'name address board category mobile')
      .sort({ date: 1 }); // Sort oldest first to calculate sequence
      
    // Calculate visit number for each visit in context of its school
    const schoolVisitsCount = {};
    const visitsWithSequence = visits.map(v => {
      const sId = v.schoolId?._id?.toString() || 'unknown';
      let vNum = null;
      if (v.status === 'completed') {
        schoolVisitsCount[sId] = (schoolVisitsCount[sId] || 0) + 1;
        vNum = schoolVisitsCount[sId];
      }
      
      return {
        ...v.toObject(),
        visitNumber: vNum,
        id: v._id.toString()
      };
    });

    // Sort back to newest first for the UI
    visitsWithSequence.sort((a, b) => new Date(b.date) - new Date(a.date));
      
    res.status(200).json(visitsWithSequence);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching visits', error: error.message });
  }
};
export const getAttendanceAdmin = async (req, res) => {
  try {
    const attendance = await Attendance.find()
      .populate('employeeId', 'name email role assignedRegion')
      .sort({ createdAt: -1 });
      
    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching attendance', error: error.message });
  }
};
