import { useEffect, useState, useRef } from "react";
import socket from "../socket";
import axios from "../axios";
import Navbar from "../components/Navbar";
import ChatBox from "../components/ChatBox";
import ProfileModal from "../components/ProfileModal";

export default function ChatPage() {

  const storedUser = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  if (!storedUser) window.location = "/login";

  const userId = storedUser?._id;

  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [text, setText] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUser, setTypingUser] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(storedUser);

  const bottomRef = useRef(null);

  // ================= SOCKET =================
  useEffect(() => {
    console.log("🔌 Socket effect running. userId:", userId);

    if (!userId) {
      console.error("❌ Cannot connect socket - userId is missing!");
      return;
    }

    socket.connect();

    // IMPORTANT → string send
    console.log("📤 Emitting setup event with userId:", String(userId));
    socket.emit("setup", String(userId));

    socket.on("onlineUsers", (users) => {
      // convert all ids to string
      console.log("🟢 ONLINE USERS RECEIVED:", users);
      setOnlineUsers(users.map(u => String(u)));
    });

    socket.on("typing", setTypingUser);
    socket.on("stopTyping", () => setTypingUser(null));

    socket.on("messageDeleted", (id) => {
      setMessages(prev => prev.filter(m => m._id !== id));
    });

    socket.on("newMessage", (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => {
      socket.off("onlineUsers");
      socket.off("typing");
      socket.off("stopTyping");
      socket.off("messageDeleted");
      socket.off("newMessage");
      socket.disconnect();
    };
  }, [userId]);

  // ================= AUTO SCROLL =================
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ================= LOAD CHATS =================
  useEffect(() => {
    const fetchChats = async () => {
      const res = await axios.get("/chats", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setChats(res.data);
    };
    fetchChats();
  }, []);

  // ================= OPEN CHAT =================
  const openChat = async (chat) => {
    socket.emit("joinChat", chat._id);
    setSelectedChat(chat);

    const msgRes = await axios.get(`/messages/${chat._id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setMessages(msgRes.data);
  };

  // ================= SEND MESSAGE =================
  const sendMessage = async () => {
    if (!text || !selectedChat) return;

    socket.emit("stopTyping", selectedChat._id);

    await axios.post(
      "/messages",
      { content: text, chatId: selectedChat._id },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setText("");
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen bg-[#0b0f13] text-white">

      {/* ================= SIDEBAR ================= */}
      <div className="w-[320px] bg-[#0f1720] border-r border-[#1f2937] flex flex-col">

        <div className="p-5 font-bold text-lg border-b border-[#1f2937]">
          💬 Chats
        </div>

        <div className="flex-1 overflow-y-auto">

          {chats.map(chat => {

            const other = chat.users?.find(
              u => String(u._id) !== String(userId)
            );

            if (!other) return null;

            const active = selectedChat?._id === chat._id;

            // 🟢 ONLINE FIX (FINAL)
            const isOnline = onlineUsers.includes(String(other._id));
            console.log(`Checking ${other.name} (ID: ${other._id}):`, {
              isOnline,
              onlineUsersArray: onlineUsers,
              otherIdAsString: String(other._id)
            });
            if (isOnline) console.log(`✅ ${other.name} is ONLINE`);

            return (
              <div
                key={chat._id}
                onClick={() => openChat(chat)}
                className={`flex items-center px-4 py-3 cursor-pointer transition border-b border-[#1f2937] ${active ? "bg-[#19212b]" : "hover:bg-[#14181d]"
                  }`}
              >

                {/* DP */}
                <div className="relative w-[42px] h-[42px] mr-3 flex-shrink-0">
                  <img
                    src={other.profilePic || "https://i.imgur.com/HeIi0wU.png"}
                    className="w-full h-full rounded-full object-cover"
                  />

                  {isOnline && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '0px',
                        right: '0px',
                        width: '14px',
                        height: '14px',
                        backgroundColor: '#22c55e',
                        borderRadius: '50%',
                        border: '3px solid #0f1720',
                        boxShadow: '0 0 10px rgba(34, 197, 94, 0.8)'
                      }}
                    />
                  )}
                </div>

                {/* NAME + LAST MESSAGE */}
                <div className="flex flex-col min-w-0">
                  <span className="text-[15px] font-semibold text-white">
                    {other.name}
                  </span>

                  <span className="text-xs text-gray-400 truncate mt-[2px]">
                    {chat.latestMessage?.content || "Start chatting"}
                  </span>
                </div>

              </div>
            );
          })}

        </div>
      </div>

      {/* ================= RIGHT PANEL ================= */}
      <div className="flex-1 flex flex-col min-w-0">

        <Navbar
          selectedChat={selectedChat}
          user={currentUser}
          logout={logout}
          openProfile={() => setProfileOpen(true)}
        />

        <ChatBox
          messages={messages}
          userId={userId}
          text={text}
          setText={setText}
          sendMessage={sendMessage}
          bottomRef={bottomRef}
          selectedChat={selectedChat}
          typingUser={typingUser}
          storedUser={currentUser}
        />
      </div>

      {/* ================= PROFILE ================= */}
      <ProfileModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        user={currentUser}
        setUser={(u) => {
          setCurrentUser(u);
          localStorage.setItem("user", JSON.stringify(u));
        }}
      />

    </div>
  );
}
