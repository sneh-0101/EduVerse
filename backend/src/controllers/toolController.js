import ToolArtifact from "../models/ToolArtifact.js";

export const createArtifact = async (req, res) => {
  const artifact = await ToolArtifact.create({ ...req.body, user: req.user._id });
  return res.status(201).json(artifact);
};

export const listArtifacts = async (req, res) => {
  const artifacts = await ToolArtifact.find({ user: req.user._id }).sort({ createdAt: -1 });
  return res.json(artifacts);
};
