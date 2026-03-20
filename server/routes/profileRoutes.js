import express from "express";
import { updateProfile } from "../controllers/authController.js";
import { protectRoute } from "../middleware/auth.js";


const router = express.Router();

router.put("/profile", protectRoute, updateProfile)


export default router;