// Backend server for Task Manager App
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const APP_NAME = process.env.APP_NAME || "Task Manager App";

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// About
app.get("/about", (req, res) => {
  res.json({
    hoTen: "Hoàng Văn Hoàng Đức",
    mssv: "2251220024",
    lop: "22CT1",
    appName: APP_NAME
  });
});

// Health
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Tasks
app.use("/tasks", taskRoutes);

app.listen(PORT, () => {
  console.log(`${APP_NAME} is running on port ${PORT}`);
});
