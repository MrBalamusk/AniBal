import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDatabase } from "./config/db.js";
import { authRoutes } from "./routes/authRoutes.js";
import { projectRoutes } from "./routes/projectRoutes.js";
import { aiRoutes } from "./routes/aiRoutes.js";
import { uploadRoutes } from "./routes/uploadRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 8080;

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "AniBal Studio API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/uploads", uploadRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "Unexpected server error", detail: error.message });
});

const start = async () => {
  await connectDatabase();
  app.listen(port, () => {
    console.log(`AniBal Studio backend running on port ${port}`);
  });
};

start();