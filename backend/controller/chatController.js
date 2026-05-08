import Chat from "../models/Chat.js";


// 🔥 1. CREATE OR GET CHAT (IMPORTANT)
export const createOrGetChat = async (req, res) => {
  try {
    const { receiverId } = req.body;

    // 🔥 check existing chat
    let chat = await Chat.findOne({
      participants: { $all: [req.userId, receiverId] }
    });

    // 🔥 agar nahi hai → create karo
    if (!chat) {
      chat = await Chat.create({
        participants: [req.userId, receiverId],
        messages: []
      });
    }

    res.json(chat);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 🔥 2. SEND MESSAGE
export const sendMessage = async (req, res) => {
  try {
    const { receiverId, text } = req.body;

    let chat = await Chat.findOne({
      participants: { $all: [req.userId, receiverId] }
    });

    if (!chat) {
      chat = await Chat.create({
        participants: [req.userId, receiverId],
        messages: []
      });
    }

    const newMessage = {
      sender: req.userId,
      text
    };

    chat.messages.push(newMessage);
    await chat.save();

    res.json(newMessage);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error sending message" });
  }
};



// 🔥 3. GET MESSAGES (chat load)
export const getMessages = async (req, res) => {
  try {
    const { receiverId } = req.params;

    const chat = await Chat.findOne({
      participants: { $all: [req.userId, receiverId] }
    }).populate("messages.sender", "username avatar");

    if (!chat) return res.json([]);

    res.json(chat.messages);

  } catch (error) {
    res.status(500).json({ message: "Error fetching messages" });
  }
};

export const deleteMessage = async (req, res) => {
  try {
    const { chatId, messageId } = req.body;

    const chat = await Chat.findById(chatId);

    chat.messages = chat.messages.filter(
      (msg) => msg._id.toString() !== messageId
    );

    await chat.save();

    res.json(chat);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};