import User from "../models/User.js";

// 🔥 GET ALL USERS (exclude current user)
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({
      _id: { $ne: req.userId } // current user remove
    }).select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 GET SINGLE USER
export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 UPDATE USER (secure + flexible)
export const updateUser = async (req, res) => {
  try {

    // only allowed fields
    const updateData = {
      name: req.body.name,
      bio: req.body.bio,
      avatar: req.body.avatar
    };

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).select("-password");

    res.json(user);

  } catch (err) {
    res.status(500).json({ message: "Error updating user" });
  }
};
 