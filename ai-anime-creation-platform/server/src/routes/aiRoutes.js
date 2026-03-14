import { Router } from "express";
import {
  characterGeneration,
  composeVideo,
  dubGeneration,
  getMyJobs,
  musicGeneration,
  sceneGeneration,
  scriptGeneration,
  subtitleGeneration,
  videoGeneration,
  voiceGeneration,
} from "../controllers/aiController.js";
import { requireAuth } from "../middleware/auth.js";

export const aiRoutes = Router();

aiRoutes.use(requireAuth);
aiRoutes.get("/jobs", getMyJobs);
aiRoutes.post("/script", scriptGeneration);
aiRoutes.post("/scene", sceneGeneration);
aiRoutes.post("/character", characterGeneration);
aiRoutes.post("/voice", voiceGeneration);
aiRoutes.post("/video", videoGeneration);
aiRoutes.post("/compose", composeVideo);
aiRoutes.post("/music", musicGeneration);
aiRoutes.post("/dub", dubGeneration);
aiRoutes.post("/subtitle", subtitleGeneration);