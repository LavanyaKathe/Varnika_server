import express from 'express';
import adminAuth from '../middleware/adminAuth.js';
import authUser from '../middleware/auth.js';
import { createCoupon, listCoupons, deleteCoupon, validateCoupon } from '../controllers/couponController.js';

const couponRouter = express.Router();

couponRouter.post('/create', adminAuth, createCoupon);
couponRouter.get('/list', listCoupons);
couponRouter.post('/delete', adminAuth, deleteCoupon);
couponRouter.post('/validate', authUser, validateCoupon);

export default couponRouter;
