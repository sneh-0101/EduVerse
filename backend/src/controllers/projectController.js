import Project from "../models/Project.js";
import { buildPagination } from "../utils/pagination.js";

export const createProject = async (req, res) => {
  const project = await Project.create({ ...req.body, owner: req.user._id });
  return res.status(201).json(project);
};

export const listProjects = async (req, res) => {
  const { skip, limit, page } = buildPagination(req);
  const [items, total] = await Promise.all([
    Project.find({ status: "approved" }).skip(skip).limit(limit).populate("owner", "fullName"),
    Project.countDocuments({ status: "approved" })
  ]);
  return res.json({ items, total, page });
};

export const getProject = async (req, res) => {
  const project = await Project.findById(req.params.id).populate("owner", "fullName");
  if (!project) return res.status(404).json({ message: "Project not found" });
  return res.json(project);
};

export const updateProject = async (req, res) => {
  const project = await Project.findOneAndUpdate(
    { _id: req.params.id, owner: req.user._id },
    req.body,
    { new: true }
  );
  if (!project) return res.status(404).json({ message: "Project not found" });
  return res.json(project);
};

export const addComment = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  project.comments.push({ user: req.user._id, message: req.body.message });
  await project.save();
  return res.json(project);
};

export const rateProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  project.rating = req.body.rating;
  await project.save();
  return res.json(project);
};
