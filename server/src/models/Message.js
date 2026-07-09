import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    content: {
      type: String,
      trim: true,
      default: "",
    },

    // 🖼 image or video url (cloudinary)
    media: {
      type: String,
      default: "",
    },

    // image | video
    mediaType: {
      type: String,
      default: "",
    },

    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Message", messageSchema);
