import Project from "../models/Project.js";
import User from "../models/User.js";

export const globalSearch = async (req, res) => {
  const term = req.query.q || "";
  const regex = new RegExp(term, "i");
  const [projects, students] = await Promise.all([
    Project.find({ title: regex, status: "approved" }).limit(5),
    User.find({ fullName: regex, role: "student" }).select("fullName avatarUrl").limit(5)
  ]);
  return res.json({ projects, students });
};
