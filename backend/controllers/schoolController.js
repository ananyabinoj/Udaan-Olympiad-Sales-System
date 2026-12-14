import School from '../models/School.js';
import Visit from '../models/Visit.js';
import mongoose from 'mongoose';

export const getSchools = async (req, res) => {
  try {
    const { employeeId } = req.query;
    let matchStage = {}; 

    const pipeline = [
      { $match: matchStage },
      {
        $lookup: {
          from: 'visits',
          let: { school_id: '$_id' }, 
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ['$schoolId', '$$school_id'] },
                    { $eq: ['$status', 'completed'] }
                  ]
                }
              }
            }
          ],
          as: 'completed_visits'
        }
      },
      {
        $lookup: {
          from: 'visits',
          let: { school_id: '$_id' },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ['$schoolId', '$$school_id'] },
                    { $eq: ['$status', 'started'] },
                    ...(employeeId && mongoose.Types.ObjectId.isValid(employeeId) 
                      ? [{ $eq: ['$employeeId', new mongoose.Types.ObjectId(employeeId)] }] 
                      : [])
                  ]
                }
              }
            }
          ],
          as: 'active_visits'
        }
      },
      {
        $addFields: {
          visitCount: { $size: '$completed_visits' },
          hasActiveVisit: { $gt: [{ $size: '$active_visits' }, 0] },
          activeVisitId: { $ifNull: [{ $arrayElemAt: ['$active_visits._id', 0] }, null] }
        }
      },
      {
        $project: {
          completed_visits: 0,
          active_visits: 0
        }
      }
    ];

    const schools = await School.aggregate(pipeline);

    // Map _id back to id for frontend compatibility since aggregation returns _id
    const formattedSchools = schools.map(s => ({
      ...s,
      id: s._id.toString()
    }));

    res.status(200).json(formattedSchools);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching schools', error: error.message });
  }
};

export const getSchoolById = async (req, res) => {
  try {
    const { id } = req.params;
    const school = await School.findById(id).populate('assignedEmployee', 'name email');
    
    if (!school) {
      return res.status(404).json({ message: 'School not found' });
    }

    const completedVisits = await Visit.countDocuments({ schoolId: id, status: 'completed' });
    
    res.status(200).json({
      ...school.toObject(),
      id: school._id.toString(),
      visitCount: completedVisits
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching school details', error: error.message });
  }
};

export const createSchool = async (req, res) => {
  try {
    const school = new School(req.body);
    await school.save();
    res.status(201).json(school);
  } catch (error) {
    res.status(500).json({ message: 'Error creating school', error: error.message });
  }
};

export const updateSchool = async (req, res) => {
  try {
    const { id } = req.params;
    const school = await School.findByIdAndUpdate(id, req.body, { new: true });
    if (!school) {
      return res.status(404).json({ message: 'School not found' });
    }
    res.status(200).json(school);
  } catch (error) {
    res.status(500).json({ message: 'Error updating school', error: error.message });
  }
};

export const deleteSchool = async (req, res) => {
  try {
    const { id } = req.params;
    const school = await School.findByIdAndDelete(id);
    if (!school) {
      return res.status(404).json({ message: 'School not found' });
    }
    res.status(200).json({ message: 'School deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting school', error: error.message });
  }
};

