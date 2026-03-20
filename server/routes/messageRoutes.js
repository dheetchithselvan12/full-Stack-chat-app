import express from "express";
import { protect } from "../middleware/auth.js";
import { getMessages } from "../controllers/messageController.js";


const router = express.Router();

router.get("/:receiverId", protect, getMessages)


export default router;