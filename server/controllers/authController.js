import bcrypt from "bcryptjs"
import { generateToken } from "../lib/utils.js";
import crypto from "crypto";
import User from "../models/User.js";
import sendEmail from "../utils/sendEmail.js";
import cloudinary from "../lib/cloudinary.js"
import { getClientUrl } from "../lib/env.js";

// Register

export const Signup = async (req, res) => {
    
    const {name, email, password} = req.body;
    try {

        if(!name || !email || !password){
            return res.json({success: false, message: "Missing Detailes"})
        }

        // Check if user exists
        const userExists = await User.findOne({email});
        if(userExists){
            return res.status(400).json({message: "User already exists"})
        }

        // hash password

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create New user

        const newUser = await User.create({
            name, 
            email, 
            password : hashedPassword,
        });

        const token = generateToken(newUser)
        const { password: _password, ...safeUser } = newUser.toObject();

        res.json({ token, userData: safeUser, message: "Account created successfully" })
    }
    catch (error) {
        console.log(error.message);
        res.status(500).json({message: error.message})
    }

};

// Login for exists user

export const Login = async (req, res) => {
    
    try {
        const {email, password} = req.body;

        // find User
        const userData = await User.findOne({email});
        if(!userData){
            return res.status(400).json({message: "Invalid email or password"});
        }

        // Compare password
        const isMatchpassword = await bcrypt.compare( password, userData.password);
        if(!isMatchpassword){
            return res.status(400).json({message: "Invalid email or password"});
        }

        const token = generateToken(userData)
        console.log("User token : ",token);

        const { password: _password, ...safeUser } = userData.toObject();

        res.json({ userData: safeUser, token, message: "Login successful" })
        
    }
    catch (error) {
        res.status(400).json({ message: error.message})
        
    }
};


export const forgotPassword = async (req, res) => {
    const {email} = req.body;

    const user = await User.findOne({email});

    if(!user){
        return res.status(400).json({message: "User not found"})
    }

    const resetToken = crypto.randomBytes(20).toString("hex");

    const hashedToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex")

    user.resetTokenPassword = hashedToken;
    user.resetTokenExpire = Date.now() + 10 * 60* 1000;

    await user.save();

    const clientUrl =
        getClientUrl() || (typeof req.headers.origin === "string" ? req.headers.origin : "");
    const resetUrl = `${clientUrl.replace(/\/$/, "") || "http://localhost:5173"}/reset-password/${resetToken}`;

    const message = `You requested a password reset.
    Click the link below:
    ${resetUrl}`;

    try {
        await sendEmail({
            email : user.email,
            subject : "Password Reset",
            message,
        })
        res.json({message : "Reset Email sent"})
    }
    catch {
        user.resetTokenPassword = undefined;
        user.resetTokenExpire = undefined;

        await user.save();
        res.json({message : "Email could not be sent"})
    }

};

export const resetPassword  = async (req, res) => {
    const {token} = req.params;
    const {password} = req.body;

    const hashedToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex")

    const user = await User.findOne({
        resetTokenPassword : hashedToken,
        resetTokenExpire : {$gt : Date.now()},
    })

    if(!user){
        return res.status(400).json({message : "Invalid or Expired token"})
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    user.resetTokenPassword = undefined;
    user.resetTokenExpire = undefined;

    await user.save();

    res.json({message : "Password reset successful"})
}


//  Controller to check if user is authenticated
export const checkAuth = (req, res) => {
    res.json({success: true, user: req.user});
};

// Controller to update user profile details
export const updateProfile = async (req, res)=> {
    try {
        const {profilePic, bio, name} = req.body;
        
        const userId = req.user._id;
        
        let updatedUser;
        
        
        if(!profilePic){
            updatedUser = await User.findByIdAndUpdate(userId, {bio, name}, {new: true});
            console.log("updated User : ",updatedUser);
        } else {
            const upload = await cloudinary.uploader.upload(profilePic);
            
            updatedUser = await User.findByIdAndUpdate(userId, {profilePic: upload.secure_url, bio, name}, {new: true})
            console.log("updated User with profilePic : ",updatedUser);
        }
        res.json({success: true, user: updatedUser})
    } catch (error) {
        
        res.json({ success: false, message: error.message})
    }
}
