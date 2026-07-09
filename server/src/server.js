import http from "http";
import dotenv from "dotenv";
import cors from "cors";
import app from "./app.js";
import connectDB from "./config/db.js";
import { initSocket } from "./socket.js";

dotenv.config();
connectDB();

const PORT = process.env.PORT || 5000;

// 🔥🔥 CORS FIX (MOST IMPORTANT)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

const httpServer = http.createServer(app);

// 🔥 socket attach
initSocket(httpServer);

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
