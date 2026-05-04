import recycleModel from "../models/recycleModel.js";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

export const createRecycleRequest = async (req, res) => {
  try {
    if (!req.file) {
      return res.json({ success: false, message: "No image uploaded" });
    }

    // Parse address JSON string
    const addressObj = JSON.parse(req.body.address || "{}");

    // Upload to Cloudinary
    const upload = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "image",
      folder: "recycle",
    });

    // Clean up local temp file
    try { fs.unlinkSync(req.file.path); } catch {}

    const newRecycle = new recycleModel({
      date: Date.now(),
      userId: req.userId,
      name: req.body.name,
      email: req.body.email,
      image: [upload.secure_url],
      address: addressObj,
    });

    await newRecycle.save();
    res.json({ success: true, message: "Recycle request saved" });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: err.message });
  }
};

export const listRecycleRequests = async (req, res) => {
  try {
    const requests = await recycleModel.find().sort({ date: -1 });
    res.json({ success: true, recycle: requests });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

export const getUserRecycleRequests = async (req, res) => {
  try {
    const requests = await recycleModel.find({ userId: req.userId }).sort({ date: -1 });
    res.json({ success: true, recycle: requests });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

export const approveRecycleRequest = async (req, res) => {
  try {
    const { id } = req.body;
    await recycleModel.findByIdAndUpdate(id, { status: "Approved" });
    res.json({ success: true, message: "Recycle request approved" });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};


