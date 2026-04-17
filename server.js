const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

let isConnected = false;

const app = express();

app.use(cors());
app.use(express.json());

app.use(async (req, res, next) => {
  if (!isConnected) {
    try {
      await connectDB();
      isConnected = true;
      console.log("MongoDB connected");
    } catch (err) {
      return res.status(500).json({ error: "Database connection failed" });
    }
  }
  next();
});

// Routes
app.use("/api/campaign", require("./routes/CampaionRoutes")); // fixed spelling
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/events", require("./routes/eventRoutes"));
app.use("/api/otp", require("./routes/otpRoutes"));
app.use("/api/participants", require("./routes/participantRoutes"));
app.use("/api/groups", require("./routes/groupsRoutes"));

// ✅ START SERVER HERE
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});