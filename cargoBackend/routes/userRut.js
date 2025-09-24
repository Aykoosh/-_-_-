const express = require("express");
const router = express.Router();
const { registerUser } = require("../controllers/userCon");

router.post("/register", registerUser);

module.exports = router;
