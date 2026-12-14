import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { setServers } from "node:dns/promises";

import connectDB from "./config/db";
import apiRouter from "./api/routes";

dotenv.config();

// Fix MongoDB Atlas SRV DNS resolution issue
setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();

const PORT = Number(process.env.PORT) || 5000;

const FRONTEND_URL =
  process.env.FRONTEND_URL || "http://localhost:5173";

// Middleware
app.use(
  cors({
    origin: FRONTEND_URL,
    methods: ["GET", "POST"],
    credentials: true,
  })
);

app.use(express.json());

// Request logger
app.use((req, _res, next) => {
  console.log(`🌐 REQUEST: ${req.method} ${req.originalUrl}`);
  next();
});

// Health check
app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "EagleEye Solution Backend is running",
  });
});

// API routes
app.use("/api", apiRouter);

// Start server
const startServer = async (): Promise<void> => {
  try {
    // Connect to MongoDB first
    await connectDB();

    // Start Express server
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`🌐 Frontend URL: ${FRONTEND_URL}`);
    });
  } catch (error) {
    console.error("❌ Server startup failed:", error);
    process.exit(1);
  }
};

startServer();