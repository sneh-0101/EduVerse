import Job from "../models/Job.js";
import JobApplication from "../models/JobApplication.js";

export const listJobs = async (_req, res) => {
  const jobs = await Job.find({ isActive: true }).populate("company", "name location");
  return res.json(jobs);
};

export const createJob = async (req, res) => {
  const job = await Job.create({ ...req.body, postedBy: req.user._id });
  return res.status(201).json(job);
};

export const applyJob = async (req, res) => {
  const application = await JobApplication.create({
    job: req.params.id,
    user: req.user._id,
    resumeUrl: req.body.resumeUrl
  });
  return res.status(201).json(application);
};
