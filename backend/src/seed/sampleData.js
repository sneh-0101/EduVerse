import dotenv from "dotenv";
import { connectDatabase } from "../config/db.js";
import User from "../models/User.js";
import Profile from "../models/Profile.js";
import Project from "../models/Project.js";
import Course from "../models/Course.js";
import Challenge from "../models/Challenge.js";

dotenv.config();

const seed = async () => {
  await connectDatabase();
  await Promise.all([
    User.deleteMany(),
    Profile.deleteMany(),
    Project.deleteMany(),
    Course.deleteMany(),
    Challenge.deleteMany()
  ]);

  const admin = await User.create({
    fullName: "Admin User",
    email: "admin@eduverse.com",
    password: "Admin@123",
    role: "admin"
  });

  const student = await User.create({
    fullName: "Riya Sharma",
    email: "riya@eduverse.com",
    password: "Student@123"
  });

  await Profile.create({
    user: student._id,
    bio: "Frontend developer and hackathon enthusiast.",
    skills: ["React", "Node.js", "Figma"],
    achievements: ["Top 10 at CodeSprint"],
    socialLinks: { github: "https://github.com/riya", linkedin: "https://linkedin.com/in/riya" }
  });

  await Project.create({
    owner: student._id,
    title: "Campus Buddy",
    description: "A student networking app.",
    techStack: ["React", "Firebase"],
    category: "App",
    status: "approved"
  });

  await Course.create({
    title: "DSA Foundations",
    description: "Arrays, stacks, queues, and trees.",
    type: "tutorial",
    topic: "DSA",
    contentUrl: "https://example.com/dsa"
  });

  await Challenge.create({
    title: "Daily Algorithm",
    description: "Solve one problem a day.",
    cadence: "daily",
    startDate: new Date()
  });

  console.log("Seed data inserted");
  process.exit(0);
};

seed();
