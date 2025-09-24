const express = require("express");
const router = express.Router();
const { login } = require("../controllers/loginCon");

router.post("/", login);

module.exports = router;
