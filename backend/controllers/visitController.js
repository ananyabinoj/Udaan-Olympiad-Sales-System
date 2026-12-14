import Visit from '../models/Visit.js';
import School from '../models/School.js';

export const startVisit = async (req, res) => {
  try {
    const { schoolId, employeeId, visitType, latitude, longitude, photo } = req.body;
    
    // Check if school exists
    const school = await School.findById(schoolId);
    if (!school) {
      return res.status(404).json({ message: 'School not found' });
    }

    const visit = new Visit({
      schoolId,
      employeeId,
      visitType,
      latitude,
      longitude,
      photo,
      status: 'started',
    });

    await visit.save();
    res.status(201).json(visit);
  } catch (error) {
    res.status(500).json({ message: 'Error starting visit', error: error.message });
  }
};

export const endVisit = async (req, res) => {
  try {
    const { visitId, notes, contactPerson, feedback, nextStep, outcome } = req.body;
    
    const visit = await Visit.findById(visitId);
    if (!visit) {
      return res.status(404).json({ message: 'Visit not found' });
    }

    visit.status = 'completed';
    if (notes) visit.notes = notes;
    if (contactPerson) visit.contactPerson = contactPerson;
    if (feedback) visit.feedback = feedback;
    if (nextStep) visit.nextStep = nextStep;
    if (outcome) visit.outcome = outcome;

    await visit.save();
    res.status(200).json(visit);
  } catch (error) {
    res.status(500).json({ message: 'Error ending visit', error: error.message });
  }
};

export const getVisits = async (req, res) => {
  try {
    const { employeeId, schoolId } = req.query;
    let query = {};
    if (employeeId) query.employeeId = employeeId;
    if (schoolId) query.schoolId = schoolId;

    const visits = await Visit.find(query)
      .populate('schoolId', 'name address')
      .populate('employeeId', 'name email')
      .sort({ createdAt: -1 });
    res.status(200).json(visits);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching visits', error: error.message });
  }
};

export const deleteVisit = async (req, res) => {
  try {
    const { id } = req.params;
    await Visit.findByIdAndDelete(id);
    res.status(200).json({ message: 'Visit aborted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error aborting visit', error: error.message });
  }
};
