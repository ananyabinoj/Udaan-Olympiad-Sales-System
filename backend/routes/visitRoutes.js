import express from 'express';
import { startVisit, endVisit, getVisits, deleteVisit } from '../controllers/visitController.js';

const router = express.Router();

router.post('/start', startVisit);
router.post('/end', endVisit);
router.get('/', getVisits);
router.delete('/:id', deleteVisit);

export default router;
