import { React, useEffect, useRef } from "react";
import { formateMessageTime } from "../../utils/formateTime.js";
import avator from "../../assets/user.png";
import sendImg from "../../assets/send.svg";

const ChatWindow = ({
  user,
  message,
  messages,
  selectedUser,
  messageSend,
  closeSelectedUser,
  typingUser,
  handleTyping,
  onlineUsers,
  handleProfile,
}) => {
  const chatHistoryRef = useRef(null);
  const currentUserId = user?._id;
  // Auto to Bottom scroll
  const scrollToBottom = () => {
    const el = chatHistoryRef.current;
    if (!el) return;

    // Scroll only the chat history pane (avoid scrolling the whole page).
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  };

  const isOnline = selectedUser ? onlineUsers[selectedUser._id] : false;

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingUser]);

  return (
    <div className={`flex flex-col h-full min-h-0 `}>
      <div
        className={`sticky top-0 p-4 border-b font-bold flex justify-between items-center shrink-0 bg-gray-500/10 backdrop:blur-md 
           `}
      >
        {selectedUser ? (
          <div className="flex items-center justify-items-end">
            <img
              src={selectedUser.profilePic || avator}
              onClick={handleProfile}
              className={`w-8 h-8 md:w-12 md:h-12 object-cover rounded-full shrink-0 cursor-pointer me-3 ${selectedUser.profilePic ? "" : "p-1 bg-white/70"} `}
            />

            <div>
              <p className="text-xl text-white">{selectedUser.name}</p>
              <p
                className={`${isOnline ? "text-green-400" : "text-gray-400"} text-xs  `}
              >
                {isOnline ? "Online" : "Offline"}
              </p>
            </div>
          </div>
        ) : (
          "Select a user"
        )}
        <div className="flex items-center justify-center">
          <span
            onClick={closeSelectedUser}
            className="p-3 cursor-pointer hover:opacity-50 md:hidden"
          >
            x
          </span>
        </div>
      </div>

      {/* Chat History */}
      <div
        ref={chatHistoryRef}
        className="flex-1 min-h-0 p-4 overflow-y-auto overscroll-contain space-y-2 scrollbar-custom"
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.senderId === currentUserId ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[75%] px-3 py-2 rounded-lg text-sm md:text-base
              ${
                msg.senderId === currentUserId
                  ? "bg-green-900 text-white"
                  : "bg-gray-400 text-black"
              }`}
            >
              {msg.text}
              <time className="ps-2 text-[10px] opacity-60 mt-1 text-right">
                {formateMessageTime(msg.createdAt)}
              </time>
            </div>
          </div>
        ))}
        {typingUser && (
          <div className="items-center space-x-1 text-white bg-green-700 text-sm mt-2 inline-block py-2 px-3 rounded-lg">
            <span>Typing</span>
            <span className="animate-bounce">.</span>
            <span className="animate-bounce delay-150">.</span>
            <span className="animate-bounce delay-300">.</span>
          </div>
        )}
      </div>

      {/* Input and Button */}
      <div className="sticky bottom-0 px-5 py-3 flex gap-4 shrink-0  backdrop:blur-md">
        <input
          type="text"
          className="flex-1 border border-white/30 bg-white/10 text-white placeholder:text-white/60 px-4 py-2  rounded-4xl focus:outline-none focus:ring-2 focus:ring-white/10 text-sm md:text-base"
          value={message}
          placeholder="Message"
          onChange={handleTyping}
        />

        <button
          onClick={messageSend}
          className={`bg-gray-100/10 border border-white/30 hover:bg-gray-100/20 text-white px-4 rounded-3xl text-sm md:text-base cursor-pointer`}
        >
          <img
            src={sendImg}
            className="w-8 h-8 invert hover:scale-110 duration-500 brightness-0"
          />
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
