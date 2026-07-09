import { Server } from "socket.io";

let io;
let onlineUsers = new Set();

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("🔥 User connected:", socket.id);

    // ================= USER ONLINE =================
    socket.on("setup", (userId) => {

      console.log("📥 SETUP EVENT RECEIVED - Raw userId:", userId, "Type:", typeof userId);

      // force string conversion (IMPORTANT)
      const id = userId.toString();

      socket.join(id);
      socket.userId = id;

      onlineUsers.add(id);

      // send online users to everyone
      io.emit("onlineUsers", Array.from(onlineUsers));

      console.log("🟢 User online:", id);
      console.log("📊 CURRENT ONLINE USERS:", Array.from(onlineUsers));
      console.log("👥 Total connected:", onlineUsers.size);
    });

    // ================= JOIN CHAT ROOM =================
    socket.on("joinChat", (chatId) => {
      socket.join(chatId);
    });

    // ================= TYPING START =================
    socket.on("typing", ({ chatId, user }) => {
      socket.to(chatId).emit("typing", user);
    });

    // ================= STOP TYPING =================
    socket.on("stopTyping", (chatId) => {
      socket.to(chatId).emit("stopTyping");
    });

    // ================= DISCONNECT =================
    socket.on("disconnect", () => {
      if (socket.userId) {
        onlineUsers.delete(socket.userId);
        io.emit("onlineUsers", Array.from(onlineUsers));
        console.log("❌ User offline:", socket.userId);
      }
    });
  });
};

export const getIO = () => {
  if (!io) throw new Error("Socket not initialized");
  return io;
};
