import Attendance from '../models/Attendance.js';

export const punchIn = async (req, res) => {
  try {
    const employeeId = req.user._id;
    const { latitude, longitude } = req.body;
    console.log(`Punch in attempt for employee: ${req.user.name} (${employeeId}) at ${latitude}, ${longitude}`);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let lastAttendance = await Attendance.findOne({
      employeeId,
      createdAt: { $gte: today }
    }).sort({ createdAt: -1 });

    if (lastAttendance && !lastAttendance.punchOutTime) {
      console.log('Already punched in today:', lastAttendance);
      return res.status(400).json({ message: 'Already punched in today' });
    }

    const attendance = new Attendance({
      employeeId,
      punchInTime: new Date(),
      location: { latitude, longitude }
    });

    await attendance.save();
    console.log('Punch in successful for:', req.user.name);
    res.status(200).json(attendance);
  } catch (error) {
    console.error('Punch in error:', error);
    res.status(500).json({ message: 'Error punching in', error: error.message });
  }
};

export const punchOut = async (req, res) => {
  try {
    const employeeId = req.user._id;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const attendance = await Attendance.findOne({
      employeeId,
      createdAt: { $gte: today }
    }).sort({ createdAt: -1 });

    if (!attendance) {
      return res.status(404).json({ message: 'No punch in record found for today' });
    }

    if (attendance.punchOutTime) {
      return res.status(400).json({ message: 'Already punched out today' });
    }

    attendance.punchOutTime = new Date();
    await attendance.save();
    res.status(200).json(attendance);
  } catch (error) {
    console.error('Punch out error:', error);
    res.status(500).json({ message: 'Error punching out', error: error.message });
  }
};
