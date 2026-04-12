import express from "express"
import User from "../models/User.js"

const router = express.Router()

router.get("/", async (req, res) => {
    try {
        const users = await User.find().select("-password");
        console.log("Some error on userRoutes: ", users);
        res.json(users);
        
    }
    catch {
        console.log("error catched userRoutes: ");
        res.status(500).json({messsage : "Server error"});
    }
});

export default router;