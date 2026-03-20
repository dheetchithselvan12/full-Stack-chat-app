import Message from "../models/Message.js";

export const getMessages = async (req, res) => {
    try{
        const {receiverId} = req.params;
        
        const message = await Message.find({
            $or: [
                { senderId: req.user._id, receiverId },
                { senderId: receiverId, receiverId: req.user._id },
            ],
        }).sort({createdAt: 1});
        res.status(200).json(message)
        

    }catch (error) {
        res.status(500).json({message: "Server error"});
    }
};
