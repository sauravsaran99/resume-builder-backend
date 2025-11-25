import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import passport from "passport";
import session from "express-session";
import "./config/passport.js";

import authRoutes from "./routes/authRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";

dotenv.config();
connectDB();

const app = express();
// ✅ 1. Correct CORS setup
app.use(
  cors({
    origin: "http://localhost:5173", // your React app
    credentials: true, // allow cookies & sessions
  })
);
app.use(express.json());

// Session for Google Auth
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // ⚠️ must be false on localhost
      sameSite: "lax", // crucial to allow cross-origin redirects
    },
  })
);
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.get("/", (req, res) => {
  res.json({ message: "Servier is running." });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
