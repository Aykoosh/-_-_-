const mongoose = require('mongoose');

const burtgelSchema = new mongoose.Schema({
  trackCode: {
    type: String,
    required: [true, "Трек код заавал оруулан уу"],
    unique: true, 
    minlength: [15, "Трек код хамгийн багадаа 15 тэмдэгт байх ёстой"],
    maxlength: [15, "Трек код хамгийн ихдээ 15 тэмдэгт байх ёстой"]

  },
  utas: {
    type: String,
    required: [true, "Утасны дугаар заавал оруулан уу"],
    minlength: [8, "Утасны дугаар 8 тэмдэгт байх ёстой"],
    maxlength: [8, "Утасны дугаар 8 тэмдэгт байх ёстой "]

  },
  ogno: {
    type: Date,
    required: true
  },
  tulub: {
    type: String,
    default: "Ирсэн",
    required: true
  },
  tultur: {
    type: Number,
    min: 1000,
    required: [true, "Төлбөр заавал оруулан уу"]
  },
  salbar: {
    type: String,
    required: true
  }
}, { timestamps: true });
const burtgel = mongoose.model("burtgel", burtgelSchema, "burtgel");

module.exports = burtgel;
