import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import cors from "cors";
import authRouter from "./routes/authRoutes.js";

dotenv.config();
connectDb();

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ROOT ROUTE (IMPORTANT)
app.get("/", (req, res) => {
  res.json({
    message: "🚀 Backend is running successfully",
    status: "OK"
  });
});

// AUTH ROUTES
app.use("/api/auth", authRouter);

// ❌ DO NOT listen in Vercel
export default app;