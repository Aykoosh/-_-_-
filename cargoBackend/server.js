require("dotenv").config({ path: "./config/config.env" });
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const cargoRoutes = require("./routes/cargoRoutes");
const loginRoutes = require("./routes/loginRuter");
const userRoutes = require("./routes/userRut");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/cargo", cargoRoutes);
app.use("/api/login", loginRoutes);
app.use("/api/user", userRoutes);

app.get("/", (req, res) => {
  res.send("MyCargo backend working ✅");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Сервер ${PORT} аслаа`));
