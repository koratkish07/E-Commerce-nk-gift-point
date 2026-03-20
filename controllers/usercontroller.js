const User = require("../models/Usermodel");

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // hide password

    res.json({
      count: users.length,
      users
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAllUsers };