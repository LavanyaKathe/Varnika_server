
import mongoose from "mongoose";

const recycleSchema = new mongoose.Schema({
    date:{type:Number,required:true},
    userId:{type: String,required: true},
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    image:{type:Array,required:true},
    address: { type: Object, required: true },
    status: { type: String, enum: ["Pending", "Approved"], default: "Pending" },
})

const recycleModel = mongoose.models.recycle || mongoose.model('recycle',recycleSchema);

export default recycleModel