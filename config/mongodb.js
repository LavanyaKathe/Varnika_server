import mongoose from "mongoose";

const connectdb = async() =>{
    mongoose.connection.on('connected',()=>{
        console.log("DB Connected")
    })
    await mongoose.connect(`${process.env.MONGODB_URL}/varnika`)
}
export default connectdb;