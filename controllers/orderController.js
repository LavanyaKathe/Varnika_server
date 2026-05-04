
import orderModel from '../models/orderModel.js'
import userModel from '../models/userModel.js' 


//placing order using cod
const placeorder = async(req,res)=>{
    try 
    {
        const {items,amount,address}= req.body
        const userId = req.userId
        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentmethod:"cod",
            payment:false,
            date:Date.now()
        }   
        const newOrder = new orderModel(orderData)
        await newOrder.save()

        await userModel.findByIdAndUpdate(userId, { cartData: {} });
        res.json({success:true,message:"Order PLaced"})
        
    }
     catch (error) 
     {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

//placing order using stripe
const placeOrderStripe = async(req,res)=>{

}

//placing order using rezorpay
const placeOrderRazorpay = async(req,res)=>{

}


//All orders for Adminpanel
const allOrders = async(req,res)=>{
    try 
    {
        const orders = await orderModel.find({})
        res.json({success:true,orders})
    } 
    catch (error) 
    {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}


//user order data for frontend
const userOrders = async(req,res)=>{
    try 
    {
        const userId = req.userId
        const orders = await orderModel.find({userId})
        res.json({success:true,orders})
    } 
    catch (error) 
    {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}


//updat order status from admin panel
const updateStatus = async(req,res)=>{
    try 
    {
        const {orderId,status} = req.body
        await orderModel.findByIdAndUpdate(orderId,{status})
        res.json({success:true,message:'Status Updated'})    
    } 
    catch (error) 
    {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

//cancel order by user
const cancelOrder = async(req,res)=>{
    try
    {
        const {orderId} = req.body
        const userId = req.userId
        const order = await orderModel.findById(orderId)
        if(!order){
            return res.json({success:false,message:'Order not found'})
        }
        if(order.userId !== userId){
            return res.json({success:false,message:'Not authorized'})
        }
        if(order.status === 'Delivered'){
            return res.json({success:false,message:'Delivered orders cannot be cancelled'})
        }
        if(order.status === 'Cancelled'){
            return res.json({success:false,message:'Order is already cancelled'})
        }
        await orderModel.findByIdAndUpdate(orderId,{status:'Cancelled'})
        res.json({success:true,message:'Order Cancelled'})
    }
    catch (error)
    {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

export{placeorder,placeOrderRazorpay,placeOrderStripe,userOrders,allOrders,updateStatus,cancelOrder}