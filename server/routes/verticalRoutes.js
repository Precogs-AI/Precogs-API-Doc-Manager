
// ==================== routes/verticalRoutes.js ====================
import express from 'express';
import {
  getAllVerticals,
  createVertical,
  updateVertical
} from '../controllers/verticalController.js';

const router = express.Router();

router.route('/')
  .get(getAllVerticals)
  .post(createVertical);

router.put('/:name', updateVertical);

export default router;