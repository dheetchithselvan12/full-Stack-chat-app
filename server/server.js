import express from "express"
import "dotenv/config"
import cors from "cors"
import { connectDB } from "./lib/db.js";
import {router} from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import messageRoute from "./routes/messageRoutes.js"
import{app, server} from "./socket.js"
import profileRoutes from "./routes/profileRoutes.js"

import path from "path"



const __dirname = path.resolve();

// Middleware
app.use(express.json({limit : "25mb"}));
app.use(express.urlencoded({ extended: true, limit: "25mb" }));
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));


app.use("/api/auth",router)
app.use("/api/auth",profileRoutes)
app.use("/api/users", userRoutes)
app.use("/api/messages", messageRoute)
app.use("/api/auth", userRoutes)

if(process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../client/dist")));

    app.get('/:path*', (req, res) => {
        res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
    });

    
}

// Connect to MongoDB
await connectDB();

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log("server is running on : http://localhost:" + PORT));
