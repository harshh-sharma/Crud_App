import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const register = async (req, res) => {
    try {
        const {name, email,password} = req.body;
        if(!name || !email | !password) {
            return res.status(400).json({
                success:false,
                message:"All feilds are required"
            });
        }

        const isEmailExits = await User.findOne({email});
        if(isEmailExits){
            return res.status(400).json({
                success:false,
                message:"User already exists"
            })
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const user = await User.create({email,password:hashPassword,name});
        if(!user){
           return res.status(400).json({
            success:false,
            message:"something went wrong"
           })
        }

        return res.status(200).json({
            success:true,
            mmessage:"user successfully registered"
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const login = async (req, res) => {
    try {
        const {email,password} = req.body;
        if(!email | !password) {
            return res.status(400).json({
                success:false,
                message:"All feilds are required"
            });
        }

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                success:false,
                message:"user not found"
            })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if(!isPasswordCorrect){
            return res.status(400).json({
                success:false,
                message:"Invalid Password"
            })
        }
        console.log("process.env.JWT_SECRET",process.env.JWT_SECRET)
        const token = await jwt.sign({id:user?._id, role:user?.role},process.env.JWT_SECRET,{expiresIn:"24h"});

        return res.status(200).json({
            success:true,
            mmessage:"user successfully registered",
            data:{user, token}
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getProfile = async (req, res) => {
    try {
        const {id} = req.user;

        if(!id){
            return res.status(400).json({
                success:false,
                message:"Id not found"
            })
        }

        const user = await User.findById(id);
        if(!user){
            return res.status(400).json({
                success:false,
                message:"something went wrong"
            })
        }

        return res.status(200).json({
            success:true,
            message:"successfully get user profile",
            data:{user}
        })
    } catch (error) {
      return res.status(500).json({
        success:false,
        message:error.message
      })  
    }
}

export  {
    register,
    login,
    getProfile
}