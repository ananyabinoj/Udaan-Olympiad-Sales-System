import express from 'express';
import { getEmployeeStats } from '../controllers/employeeController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/stats', protect, getEmployeeStats);

export default router;
