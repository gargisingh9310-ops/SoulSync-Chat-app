import mongoose from "mongoose";

// 🔥 Message Schema
const messageSchema = new mongoose.Schema({
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  text: {
    type: String,
    default: "" // 🔥 change (image-only msg allow karega)
  },

  image: {
    type: String,
    default: ""
  },

  seen: {
    type: Boolean,
    default: false
  }

}, { timestamps: true });


// 🔥 Chat Schema
const chatSchema = new mongoose.Schema({
  participants: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  ],

  messages: [messageSchema]

}, { timestamps: true });


// 🔥 FIX (nodemon crash avoid)
const Chat = mongoose.models.Chat || mongoose.model("Chat", chatSchema);

export default Chat;