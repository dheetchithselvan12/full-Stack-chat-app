import express from "express"
import User from "../models/User.js"

const router = express.Router()

router.get("/", async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.json(users);
    }
    catch {
        res.status(500).json({messsage : "Server error"});
    }
});

export default router;