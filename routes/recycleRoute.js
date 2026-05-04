import express from 'express';
import upload from '../middleware/multer.js';
import authUser from '../middleware/auth.js';
import adminAuth from '../middleware/adminAuth.js';
import { createRecycleRequest, listRecycleRequests, getUserRecycleRequests, approveRecycleRequest } from '../controllers/recycleController.js';

const recycleRouter = express.Router();

recycleRouter.post('/create', authUser, upload.single('image'), createRecycleRequest);
recycleRouter.get('/list', listRecycleRequests);
recycleRouter.post('/user', authUser, getUserRecycleRequests);
recycleRouter.post('/approve', adminAuth, approveRecycleRequest);

export default recycleRouter;






