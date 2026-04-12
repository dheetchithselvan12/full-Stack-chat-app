import { useEffect, useState, useRef, useContext } from "react";
import ChatWindow from "../components/chat/ChatWindow";
import UserList from "../components/chat/UserList";
import { getUsers } from "../services/userService";
import { getMessages } from "../services/messageService";
import socket from "../../src/socket.js";
import chatImg from "../assets/chat.png";
import RightSidebar from "../components/chat/RightSidebar.jsx";
import AuthContext from "../context/AuthContext";
const Chat = () => {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);

  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState("");
  const [typingUser, setTypingUser] = useState(null);
  const [openMenu, setopenMenu] = useState(false);

  const [messages, setMessages] = useState([]);
  const userToken = localStorage.getItem("token");
  const storedUser = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user")) : null;
  const currentUser = user || storedUser; // currentUser means who logged-in

  const [togleProfile, setTogleProfile] = useState(false);

  const selectedUserId = selectedUser?._id;

  const handleProfile = () => {
    setTogleProfile(!togleProfile);
  };

  const isTypingRef = useRef(null);
  const typingTimeoutRef = useRef(false);

  const closeSelectedUser = () => {
    setSelectedUser(null);
  };

  const showMenu = () => {
    setopenMenu(!openMenu);
  };

  const handleTyping = (e) => {
    setMessage(e.target.value);

    if (!isTypingRef.current) {
      socket.emit("typing", {
        senderId: currentUser._id,
        receiverId: selectedUserId,
      });
      isTypingRef.current = true;
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stopTyping", {
        senderId: currentUser._id,
        receiverId: selectedUserId,
      });
      isTypingRef.current = false;
    }, 2000);
  };

  // Show if user is typing
  useEffect(() => {
    socket.on("showTyping", ({ senderId }) => {
      if (selectedUserId === senderId) {
        setTypingUser(senderId);
      }
    });

    socket.on("hideTyping", ({ senderId }) => {
      if (selectedUserId === senderId) {
        setTypingUser(null);
      }
    });

    return () => {
      socket.off("showTyping");
      socket.off("hideTyping");
    };
  }, [selectedUser, selectedUserId]);

  // user is join and get online users
  useEffect(() => {
    if (!user) return;
    socket.emit("join", user._id);

    socket.on("getOnlineUsers", (users) => {
      setOnlineUsers(users);
    });

    socket.on("receiveMessage", (data) => {
      if (data.senderId === selectedUserId && data.receiverId === user._id) {
        const messageData = data;

        setMessages((prev) => [...prev, messageData]);
      }
    });

    return () => {
      socket.off("getOnlineUsers");
      socket.off("receiveMessage", () => {
        console.log("Usesr is disconnected");
      });
    };
  }, [user, selectedUser, selectedUserId]);

  // send message to selected user
  const messageSend = () => {
    if (!message) return;
    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;

    // Send message to server
    socket.emit("sendMessage", {
      senderId: user._id,
      receiverId: selectedUserId,
      text: trimmedMessage,
    });

    // sender sees message immediately.
    setMessages((prev) => [
      ...prev,
      {
        senderId: user._id,
        receiverId: selectedUserId,
        text: trimmedMessage,
        createdAt: new Date().toISOString(),
      },
    ]);

    setMessage("");
  };

  // fetch user Messages
  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedUser) return;

      try {
        const res = await getMessages(selectedUser._id, userToken);

        setMessages(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchMessages();
  }, [selectedUser, userToken]);

  // fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      setLoadingUsers(true);
      try {
        const { data } = await getUsers();

        //  Remove logged-in users from list
        if (!user) {
          setUsers(data);
        } else {
          const filteredUsers = data.filter(
            (userItem) => userItem._id !== user._id,
          );
          setUsers(filteredUsers);
        }
      } catch (err) {
        console.error("Error fetching users:", err);
        setUsers([]);
      } finally {
        setLoadingUsers(false);
      }
    };
    fetchUsers();
  }, [user]);

  return (
    <div className="h-dvh md:h-screen flex items-center justify-center p-0 md:p-4">
      <div className="glass flex flex-col md:flex-row w-full max-w-6xl h-full md:h-[80vh] rounded-xl overflow-hidden min-h-0">
        <div
          className={`
        ${selectedUser ? "hidden md:block" : "block"}
        w-full md:w-1/4 border-r h-full min-h-0
      `}
        >
          <UserList
            users={users}
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
            onlineUsers={onlineUsers}
            showMenu={showMenu}
            openMenu={openMenu}
            loading={loadingUsers}
          />
        </div>

        <div
          className={`
            ${selectedUser ? "block" : "hidden md:block"}
            ${togleProfile ? "hidden md:block" : "block"}
            w-full md:w-3/4 h-full min-h-0`}
        >
          {selectedUser ? (
            <ChatWindow
              onlineUsers={onlineUsers}
              selectedUser={selectedUser}
              message={message}
              setMessages={setMessages}
              messages={messages}
              messageSend={messageSend}
              user={user}
              closeSelectedUser={closeSelectedUser}
              typingUser={typingUser}
              currentUser={currentUser}
              handleTyping={handleTyping}
              setTogleProfile={setTogleProfile}
              handleProfile={handleProfile}
              togleProfile={togleProfile}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full">
              <img
                src={chatImg}
                className="w-25 h-25 my-2 opacity-70 invert brightness-0"
              />
              <h2 className="text-gray-400">Select a user to start chat</h2>
            </div>
          )}
        </div>

        {selectedUser && togleProfile && (
          <div className="relative w-full md:w-1/3 md:border-l flex flex-col justify-center items-center h-full min-h-0 p-6">
            <div
              onClick={() => setTogleProfile(!togleProfile)}
              className="absolute top-2 right-3 cursor-pointer hover:opacity-70 text-white"
            >
              x
            </div>
            <RightSidebar selectedUser={selectedUser} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;
