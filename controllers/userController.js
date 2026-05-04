
import userModel from '../models/userModel.js'
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';

const createToken =(id) =>{
    return jwt.sign({id},process.env.JWT_SECRET)
}

//Route for user Login//
const loginUser = async (req,res)=>{
    try 
    {
        const {email,password} = req.body;
        
        const user = await userModel.findOne({email});

        if(!user)
        {
            return res.json({success:false,message:"User Does not Exists"})
        }
        
        const isMatch = await bcrypt.compare(password,user.password);
        if(isMatch)
        {
            const token = createToken(user._id)
             res.json({success:true,token})
        }
        else
        {
            res.json({success:false,message:"Invalid Credentails"})
        }
    } catch (error) 
    {
        console.log(error);
        res.json({success:false,message:error.message})    
    }
}


//Route for user Registration//
const registerUser = async(req,res)=>{
 try
{
    const {name,email,password} = req.body; 
    
    //checking user already exists or not
    const exists = await userModel.findOne({email});
    if(exists)
    {
        return res.json({success:false,message:"User Already Exists"})
    }

    //validating email format and strong password

    if(!validator.isEmail(email))
    {
        return res.json({success:false,message:"Enter a Valid Email"})
    }
    if(password.length < 8)
    {
        return res.json({success:false,message:"Please enter strong password"})
    }

    //hashing user password

    const salt = await bcrypt.genSalt(10)
    const hashedpassword = await bcrypt.hash(password,salt)

    const newUser = new userModel({
        name,
        email,
        password:hashedpassword
    })
    const user = await newUser.save();

    const token = createToken(user._id)
    res.json({success:true,token})    

}
 catch (error) {
    console.log(error);
    res.json({success:false,message:error.message})
 }
}


//Route for Admin Login
const adminLogin = async(req,res)=>{
    try 
    {
        const {email,password} = req.body
        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD)
            {
                const token = jwt.sign({ data: email + password }, process.env.JWT_SECRET);
                res.json({success:true,token})
            }    
            else
            {
                res.json({success:false,message:"Invalid Crdedentails"})
            }
    } catch (error) 
    {
        console.log(error);
        res.json({success:false,message:error.message})       
    }
}

//Route for getting user profile
const getUserProfile = async (req,res)=>{
    try 
    {
        const userId = req.userId;
        
        const user = await userModel.findById(userId);
        
        if(!user)
        {
            return res.json({success:false,message:"User not found"})
        }
        
        res.json({success:true,user:{name:user.name,email:user.email}})
    } catch (error) 
    {
        console.log(error);
        res.json({success:false,message:error.message})    
    }
}

export {loginUser,registerUser,adminLogin,getUserProfile}