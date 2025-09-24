const express = require("express");
const router = express.Router();
const { getAllburtgel, getBurtgelByTrackCode, getBurtgelByDugaar, createburtgel, updateburtgel, deleteburtgel } = require("../controllers/cargoController");
 
// Бүх ачааг авах
router.get("/", getAllburtgel);

router.get("/:trackCode", getBurtgelByTrackCode);


router.get("/utas/:utas", getBurtgelByDugaar);

// Шинэ ачаа нэмэх
router.post("/", createburtgel);

// Ачаа засах
router.put("/:id", updateburtgel);

// Ачаа устгах
router.delete("/:id", deleteburtgel);

module.exports = router;
