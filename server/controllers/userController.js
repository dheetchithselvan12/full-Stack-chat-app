import cloudinary from "../lib/cloudinary.js";
import User from "../models/User.js";

export const updateProfile = async (req, res) => {
    try {
        const {profilePic, bio, fullName} = req.body;

        const userId = req.user._id;
        let updatedUser;

        if(!profilePic){
            updatedUser = await User.findByIdAndUpdate(userId, {bio, fullName}, 
            {new: true})
        } else {
            const upload = await cloudinary.uploader.upload(profilePic);

            updatedUser = await User.findByIdAndUpdate(userId, {profilePic: upload.secure_url, bio, fullName}, {new: true})
        }
        res.status(201).json({success: true, user: updatedUser})
    }catch (error){
        console.log(error.message);
        
        res.status(500).json({success: false, message: error.message})

    }
}