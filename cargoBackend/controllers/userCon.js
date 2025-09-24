const User = require("../models/userModel");

const registerUser = async (req, res) => {
  const { name, utas, pass, status } = req.body;

  try {
    // давхар бүртгэл шалгах
    const oldUser = await User.findOne({ utas });
    if (oldUser) {
      return res.status(400).json({ message: "Энэ утасны дугаар бүртгэгдсэн байна" });
    }

    const newUser = new User({ name, utas, pass, status });
    await newUser.save();

    res.status(201).json({
      success: true,
      message: "Хэрэглэгч амжилттай бүртгэгдлээ",
      user: newUser,
    });
  } catch (err) {
    res.status(500).json({ message: "Серверийн алдаа: " + err.message });
  }
};

module.exports = { registerUser };
