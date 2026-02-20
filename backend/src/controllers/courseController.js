import Course from "../models/Course.js";

export const listCourses = async (_req, res) => {
  const courses = await Course.find().sort({ createdAt: -1 });
  return res.json(courses);
};

export const createCourse = async (req, res) => {
  const course = await Course.create({ ...req.body, createdBy: req.user._id });
  return res.status(201).json(course);
};

export const updateCourse = async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!course) return res.status(404).json({ message: "Course not found" });
  return res.json(course);
};
