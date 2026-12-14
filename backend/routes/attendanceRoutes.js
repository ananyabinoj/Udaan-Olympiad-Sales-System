import express from 'express';
import { punchIn, punchOut } from '../controllers/attendanceController.js';

const router = express.Router();

router.post('/punchin', punchIn);
router.post('/punchout', punchOut);

export default router;
