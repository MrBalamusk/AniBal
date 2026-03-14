import { Router } from "express";
import { uploadMedia } from "../controllers/uploadController.js";
import { requireAuth } from "../middleware/auth.js";

export const uploadRoutes = Router();

uploadRoutes.use(requireAuth);
uploadRoutes.post("/", uploadMedia);