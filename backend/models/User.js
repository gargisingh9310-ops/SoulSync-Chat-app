import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true
  },

  name: {
    type: String,
    default: ""
  },

  avatar: {
    type: String, // base64 ya URL
    default: ""
  },

  bio: {
    type: String,
    default: "Hey, I am using chat app"
  },

  // 🔥 ONLINE STATUS
  isOnline: {
    type: Boolean,
    default: false
  },

  // 🔥 LAST SEEN
  lastSeen: {
    type: Date,
    default: null
  },

  // 🔥 SOCKET ID (future realtime)
  socketId: {
    type: String,
    default: null
  }

}, { timestamps: true });


// 🔥 AUTO UPDATE lastSeen jab offline ho
userSchema.pre("save", function (next) {
  if (!this.isOnline) {
    this.lastSeen = new Date();
  }
  next();
});


// 🔥 SAFE EXPORT (nodemon crash fix)
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;