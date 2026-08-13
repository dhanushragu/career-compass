require("dotenv").config();
const authMiddleware = require("./middleware/authMiddleware");
const express = require("express");
const cors = require("cors");

const app = express();

require("./config/db");

app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");

app.get("/", (req, res) => {
  res.json({
    message: "CareerCompass Backend Running"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/assessment", assessmentRoutes);
const PORT = process.env.PORT || 5000;
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Internal Server Error"
  });
});

app.get("/api/user/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed successfully",
    user: req.user
  });
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});