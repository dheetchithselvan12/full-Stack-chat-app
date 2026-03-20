import express from "express"
import { forgotPassword, Login, resetPassword, Signup } from "../controllers/authController.js";

const router = express.Router();


router.post("/signup", Signup);
router.post("/login", Login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

export {router};