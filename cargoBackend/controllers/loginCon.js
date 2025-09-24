
const User = require("../models/userModel");
const login = async (req, res) => {
  const { utas, pass } = req.body;

  try {
    const user = await User.findOne({ utas, pass });

    if (!user) {
      return res.status(401).json({ message: "Нэвтрэх мэдээлэл буруу байна." });
    }

    if (user.status === "admin") {
      return res.status(200).json({
        success: true,
        message: "Амжилттай нэвтэрлээ (admin)",
        redirect: "/admin-page", // front-end дээр энэ хуудас руу шилжих
        user
      });
    } else if (user.status === "user") {
      return res.status(200).json({
        success: true,
        message: "Амжилттай нэвтэрлээ (user)",
        redirect: "/user-page",
        user
      });
    } else {
      return res.status(403).json({ message: "Хандах эрхгүй статус." });
    }

  } catch (err) {
    res.status(500).json({ message: "Серверийн алдаа: " + err.message });
  }
};
module.exports = { login };