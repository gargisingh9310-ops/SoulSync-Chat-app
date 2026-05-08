import express from "express";
import {
  getUsers,
  getUser,
  updateUser
} from "../controller/userController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();


// 🔥 GET ALL USERS
router.get("/", protect, getUsers);


// 🔥 GET SINGLE USER
router.get("/:id", protect, getUser);


// 🔥 UPDATE USER (ONLY OWN PROFILE)
router.put("/:id", protect, updateUser);


// 🔥 LOGOUT (online → offline)
router.post("/logout", protect, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.userId, {
      isOnline: false,
      lastSeen: new Date()
    });

    res.json({ message: "Logged out" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


export default router;