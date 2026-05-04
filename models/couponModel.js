import mongoose from "mongoose";

const couponSchema = new mongoose.Schema({
    code: { type: String, required: true, unique: true },
    message: { type: String, required: true },
    discount: { type: Number, required: true },
    category: { type: Array, required: true },
    active: { type: Boolean, default: true },
    date: { type: Number, default: Date.now },
});

const couponModel = mongoose.models.coupon || mongoose.model('coupon', couponSchema);

export default couponModel;
