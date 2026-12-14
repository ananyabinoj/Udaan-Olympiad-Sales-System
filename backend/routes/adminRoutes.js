import express from 'express';
import { 
  getDashboardStats, 
  getEmployees, 
  createEmployeeAdmin, 
  getVisitsAdmin, 
  getAttendanceAdmin,
  updateEmployeeAdmin,
  deleteEmployeeAdmin
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/dashboard', protect, adminOnly, getDashboardStats);
router.get('/employees', protect, adminOnly, getEmployees);
router.post('/employees', protect, adminOnly, createEmployeeAdmin);
router.get('/visits', protect, adminOnly, getVisitsAdmin);
router.get('/attendance', protect, adminOnly, getAttendanceAdmin);
router.put('/employees/:id', protect, adminOnly, updateEmployeeAdmin);
router.delete('/employees/:id', protect, adminOnly, deleteEmployeeAdmin);

export default router;
