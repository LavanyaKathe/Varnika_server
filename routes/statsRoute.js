import express from 'express';
import adminAuth from '../middleware/adminAuth.js';
import { getStats } from '../controllers/statsController.js';

const statsRouter = express.Router();

statsRouter.post('/overview', adminAuth, getStats);

export default statsRouter;
