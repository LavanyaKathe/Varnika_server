import userModel from "../models/userModel.js";
import productModel from "../models/productmodel.js";
import orderModel from "../models/orderModel.js";

export const getStats = async (req, res) => {
  try {
    const [users, products, orders] = await Promise.all([
      userModel.countDocuments(),
      productModel.countDocuments(),
      orderModel.countDocuments(),
    ]);

    const revenueResult = await orderModel.aggregate([
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);
    const revenue = revenueResult.length > 0 ? revenueResult[0].total : 0;

    res.json({ success: true, users, products, orders, revenue });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};
