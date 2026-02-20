import User from "../models/User.js";
import Project from "../models/Project.js";
import Job from "../models/Job.js";
import Course from "../models/Course.js";

export const getDashboard = async (_req, res) => {
  const [users, projects, jobs] = await Promise.all([
    User.countDocuments(),
    Project.countDocuments(),
    Job.countDocuments()
  ]);
  return res.json({ users, projects, jobs });
};

export const listStudents = async (_req, res) => {
  const students = await User.find({ role: "student" }).select("fullName email status");
  return res.json(students);
};

export const updateStudentStatus = async (req, res) => {
  const student = await User.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!student) return res.status(404).json({ message: "Student not found" });
  return res.json(student);
};

export const moderateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, isFeatured: req.body.isFeatured },
    { new: true }
  );
  if (!project) return res.status(404).json({ message: "Project not found" });
  return res.json(project);
};

export const updateCourse = async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!course) return res.status(404).json({ message: "Course not found" });
  return res.json(course);
};
