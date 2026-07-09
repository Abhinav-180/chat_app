import Message from "./Message";
import socket from "../socket";
import axios from "../axios";
import { useRef } from "react";

export default function ChatBox({
  messages,
  userId,
  text,
  setText,
  sendMessage,
  bottomRef,
  selectedChat,
  typingUser,
  storedUser
}) {

  const typingTimeout = useRef(null);

  // 🔥 typing
  const handleTyping = (e) => {
    setText(e.target.value);

    if (!selectedChat) return;

    socket.emit("typing", {
      chatId: selectedChat._id,
      user: storedUser.name
    });

    clearTimeout(typingTimeout.current);

    typingTimeout.current = setTimeout(() => {
      socket.emit("stopTyping", selectedChat._id);
    }, 1200);
  };

  // 🔥 IMAGE / VIDEO SEND
  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file || !selectedChat) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("chatId", selectedChat._id);

    try {
      await axios.post("/messages/media", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      e.target.value = "";
    } catch (err) {
      console.log(err);
      alert("Upload failed");
    }
  };

  return (
    <div className="flex flex-col h-full w-full">

      {/* MESSAGES AREA */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 bg-white/5 backdrop-blur-xl">

        {!selectedChat && (
          <h2 className="text-gray-400 text-lg">
            Select chat to start messaging
          </h2>
        )}

        {messages.map((m) => (
          <Message key={m._id} msg={m} userId={userId} />
        ))}

        {typingUser && typingUser !== storedUser.name && (
          <div className="text-gray-400 text-sm italic animate-pulse">
            {typingUser} is typing...
          </div>
        )}

        <div ref={bottomRef}></div>
      </div>

      {/* INPUT AREA — FIXED BOTTOM */}
      {selectedChat && (
        <div className="
          flex-shrink-0
          p-4
          border-t
          border-white/10
          bg-[#0f1720]
        ">

          <div className="flex items-center gap-3">

            {/* ATTACH */}
            <label className="cursor-pointer text-xl opacity-80 hover:opacity-100 transition">
              📎
              <input
                type="file"
                accept="image/*,video/*"
                hidden
                onChange={handleFile}
              />
            </label>

            {/* INPUT */}
            <input
              value={text}
              onChange={handleTyping}
              placeholder="Type a message..."
              className="
                flex-1
                px-4 py-3
                rounded-full
                bg-white/10
                border
                border-white/10
                text-white
                outline-none
                focus:ring-2
                focus:ring-green-500
              "
            />

            {/* SEND */}
            <button
              onClick={sendMessage}
              className="
                px-5 py-3
                rounded-full
                bg-gradient-to-r
                from-green-500
                to-emerald-600
                text-white
                font-medium
                hover:scale-105
                transition
                shadow-md
              "
            >
              Send
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
