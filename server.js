import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectdb from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';
import recycleRouter from './routes/recycleRoute.js';
import couponRouter from './routes/couponRoute.js';
import statsRouter from './routes/statsRoute.js';

//appconfig
const app = express();
const port = process.env.PORT || 4000
connectdb()
connectCloudinary()

//middleware
app.use(express.json());
app.use(cors());

//api endpoints

app.use('/api/user',userRouter)

app.use('/api/allproduct',productRouter)

app.use('/api/cart',cartRouter)

app.use('/api/order',orderRouter)
app.use('/api/recycle',recycleRouter)
app.use('/api/coupon',couponRouter)
app.use('/api/stats',statsRouter)

app.get('/',(req,res)=>{
    res.send("API working");
})

app.listen(port,()=>{
    console.log('Server Started on port'+port);
})