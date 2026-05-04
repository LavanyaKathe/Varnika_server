import couponModel from "../models/couponModel.js";

export const createCoupon = async (req, res) => {
  try {
    const { code, message, discount, category } = req.body;

    const exists = await couponModel.findOne({ code: code.toUpperCase() });
    if (exists) {
      return res.json({ success: false, message: "Coupon code already exists" });
    }

    const coupon = new couponModel({
      code: code.toUpperCase(),
      message,
      discount,
      category,
    });

    await coupon.save();
    res.json({ success: true, message: "Coupon created successfully" });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

export const listCoupons = async (req, res) => {
  try {
    const coupons = await couponModel.find().sort({ date: -1 });
    res.json({ success: true, coupons });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

export const deleteCoupon = async (req, res) => {
  try {
    await couponModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Coupon deleted" });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

export const validateCoupon = async (req, res) => {
  try {
    const { code } = req.body;
    const coupon = await couponModel.findOne({ code: code.toUpperCase(), active: true });

    if (!coupon) {
      return res.json({ success: false, message: "Invalid or expired coupon code" });
    }

    res.json({
      success: true,
      discount: coupon.discount,
      category: coupon.category,
      message: coupon.message,
    });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};
