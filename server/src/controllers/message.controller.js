import Message from "../models/Message.js";
import Chat from "../models/Chat.js";
import { getIO } from "../socket.js";
import cloudinary from "../config/cloudinary.js";


// ================= TEXT MESSAGE =================
export const sendMessage = async (req, res) => {
  try {
    const { content, chatId } = req.body;

    if (!chatId || (!content && content !== "")) {
      return res.status(400).json({ message: "Invalid data" });
    }

    let message = await Message.create({
      sender: req.user._id,
      content,
      chat: chatId,
    });

    message = await message.populate("sender", "name email");
    message = await message.populate({
      path: "chat",
      populate: { path: "users", select: "name email" },
    });

    await Chat.findByIdAndUpdate(chatId, {
      latestMessage: message,
    });

    const io = getIO();
    message.chat.users.forEach((u) => {
      io.to(u._id.toString()).emit("newMessage", message);
    });

    res.status(201).json(message);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= FETCH =================
export const fetchMessages = async (req, res) => {
  try {
    const messages = await Message.find({
      chat: req.params.chatId,
    })
      .populate("sender", "name email")
      .populate({
        path: "chat",
        populate: { path: "users", select: "name email" },
      });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


// ================= DELETE MESSAGE =================
// ================= DELETE MESSAGE =================
export const deleteMessage = async (req, res) => {
  try {
    const msgId = req.params.id;

    const message = await Message.findById(msgId);

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    // only sender delete allowed
    if (message.sender.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await message.deleteOne();

    // realtime delete emit
    const io = getIO();
    io.emit("messageDeleted", msgId);

    res.json({ success: true, msgId });

  } catch (err) {
    console.log("Delete error:", err);
    res.status(500).json({ message: "Server error" });
  }
};





// ================= IMAGE / VIDEO =================
export const sendMedia = async (req, res) => {
  try {
    const { chatId } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ message: "No file" });

    const stream = cloudinary.uploader.upload_stream(
      { resource_type: "auto" },
      async (error, uploaded) => {
        if (error) return res.status(500).json({ message: "Upload fail" });

        let message = await Message.create({
          sender: req.user._id,
          chat: chatId,
          media: uploaded.secure_url,
          mediaType: uploaded.resource_type, // image/video
        });

        message = await message.populate("sender", "name email");
        message = await message.populate({
          path: "chat",
          populate: { path: "users", select: "name email" },
        });

        await Chat.findByIdAndUpdate(chatId, {
          latestMessage: message,
        });

        const io = getIO();
        message.chat.users.forEach((u) => {
          io.to(u._id.toString()).emit("newMessage", message);
        });

        res.status(201).json(message);
      }
    );

    stream.end(file.buffer);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};
