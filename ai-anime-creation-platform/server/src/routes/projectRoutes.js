import { Router } from "express";
import { createProject, getMyProjects, updateProject } from "../controllers/projectController.js";
import { requireAuth } from "../middleware/auth.js";

export const projectRoutes = Router();

projectRoutes.use(requireAuth);
projectRoutes.get("/", getMyProjects);
projectRoutes.post("/", createProject);
projectRoutes.patch("/:projectId", updateProject);