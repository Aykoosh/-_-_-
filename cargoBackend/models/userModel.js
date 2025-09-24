const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Нэр заавал оруулна уу"]
  },
  utas: {
    type: String,
    required: [true, "Утасны дугаар заавал оруулна уу"]
  },
  pass: {
    type: String,
    required: [true, "Нууц үг оруулна уу"]
  },
  status: {
    type: String,
    default: "user"
  }
});

module.exports = mongoose.model("User", userSchema, "users");
