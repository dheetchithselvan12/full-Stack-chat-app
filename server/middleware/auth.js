import User from "../models/User.js";
import jwt from "jsonwebtoken"

// Middleware to protect route


export const protectRoute = async (req, res, next) => {
    try {
        // Accept either standard auth header or a custom `token` header.
        const authHeader = req.headers.authorization;
        const bearerToken = authHeader?.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : undefined;
        const token = bearerToken || req.headers.token;

        if (!token) {
            return res.status(401).json({ success: false, message: "No token" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        const user = await User.findById(decoded.userId).select("-password");
        
        if(!user) return res.json({success: false, message: "User not found"});
        req.user = user;
        next();
    }
    catch(error) {
        
        res.json({success: false, message: error.message});
    }
};

// Protect route for load chat history
export const protect = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if(!token) return res.status(401).json({message : "No token"});

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await User.findById(decoded.userId).select("-password");
        next();
    }
    catch (error) {       
        res.status(401).json({message : "Protect Route : Not Authorized"})
    }
};

