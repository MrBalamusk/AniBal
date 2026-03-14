import { Project } from "../models/Project.js";

export const createProject = async (req, res) => {
  const project = await Project.create({
    ...req.body,
    ownerId: req.user.userId,
  });

  return res.status(201).json(project);
};

export const getMyProjects = async (req, res) => {
  const projects = await Project.find({ ownerId: req.user.userId }).sort({ updatedAt: -1 });
  return res.json(projects);
};

export const updateProject = async (req, res) => {
  const project = await Project.findOneAndUpdate(
    { _id: req.params.projectId, ownerId: req.user.userId },
    req.body,
    { new: true }
  );

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  return res.json(project);
};