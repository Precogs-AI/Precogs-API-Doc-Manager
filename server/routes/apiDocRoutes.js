

// ==================== routes/apiDocRoutes.js ====================
import express from 'express';
import {
  getAllApiDocs,
  getApiDocsByVertical,
  getApiDocById,
  createApiDoc,
  updateApiDoc,
  deleteApiDoc,
  bulkCreateApiDocs
} from '../controllers/apiDocController.js';

const router = express.Router();

router.route('/')
  .get(getAllApiDocs)
  .post(createApiDoc);

router.post('/bulk', bulkCreateApiDocs);

router.route('/:id')
  .get(getApiDocById)
  .put(updateApiDoc)
  .delete(deleteApiDoc);

router.get('/vertical/:vertical', getApiDocsByVertical);

export default router;
