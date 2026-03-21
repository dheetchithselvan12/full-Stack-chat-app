import { Server } from "socket.io";
import http from "http";
import express from "express";
import Message from "./models/Message.js";
import { corsOrigin } from "./lib/cors.js";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors : {
        origin : corsOrigin,
        methods : ["GET", "POST"],
        credentials: true,
    },
});



// socket connection

const onlineUsers = {};

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("join", (userId) => {
        
        onlineUsers[userId] = socket.id;

        console.log("getOnlineUsers : ",onlineUsers);
        io.emit("getOnlineUsers",onlineUsers)
        
    });

    // Listen Server incoming message
    socket.on("sendMessage", async ({senderId, receiverId, text,}) => {

        try {
            const newMessage = await Message.create({
                senderId,
                receiverId,
                text,
            });

            const receivereSocketId = onlineUsers[receiverId];   

            if(receivereSocketId){
                io.to(receivereSocketId).emit("receiveMessage",newMessage)
                
            }
            socket.emit("receiveMessage", newMessage,)
            console.log("Message : ", newMessage);
            
            console.log(`Sender : ${senderId}, Receiver : ${receivereSocketId}, Message : ${text}`);

        }catch (error){
            console.log("Message save error", error.message);
        }
        
    });

    socket.on("typing", ({senderId, receiverId}) => {
        const receivereSocketId = onlineUsers[receiverId];

        if(receivereSocketId) {
            io.to(receivereSocketId).emit("showTyping", {senderId});
        };
    });

    socket.on("stopTyping", ({senderId, receiverId}) => {
        const receivereSocketId = onlineUsers[receiverId];

        if(receivereSocketId) {
            io.to(receivereSocketId).emit("hideTyping", {senderId});
        }
    });

    // User disconnection

    socket.on("disconnect", () => {
        for(let userId in onlineUsers){
            if(onlineUsers[userId] === socket.id){
                delete onlineUsers[userId];
            }
        }
        io.emit("getOnlineUsers",onlineUsers)
        console.log("User disconnect");  
    })
})

export {app, server}
