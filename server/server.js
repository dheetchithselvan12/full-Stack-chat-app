import express from "express"
import "dotenv/config"
import cors from "cors"
import { connectDB } from "./lib/db.js";
import { corsOrigin } from "./lib/cors.js";
import {router} from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import messageRoute from "./routes/messageRoutes.js"
import{app, server} from "./socket.js"
import profileRoutes from "./routes/profileRoutes.js"

import path from "path"
import { fileURLToPath } from "url";



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json({limit : "25mb"}));
app.use(express.urlencoded({ extended: true, limit: "25mb" }));
app.use(cors({
    origin: corsOrigin,
    credentials: true
}));


app.use("/api/auth",router)
app.use("/api/auth",profileRoutes)
app.use("/api/users", userRoutes)
app.use("/api/messages", messageRoute)
app.use("/api/auth", userRoutes)

if(process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../client/dist")));

    app.get(/^(?!\/api|\/socket\.io).*/, (req, res) => {
        res.sendFile(path.join(__dirname, "../client", "dist", "index.html"));
    });

    
}

// Connect to MongoDB
await connectDB();

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log("server is running on : http://localhost:" + PORT));
