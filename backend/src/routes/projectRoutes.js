import { Router } from "express";
import { authenticate } from "../middlewares/auth.js";
import {
  createProject,
  listProjects,
  getProject,
  updateProject,
  addComment,
  rateProject
} from "../controllers/projectController.js";

const router = Router();

router.get("/", listProjects);
router.post("/", authenticate, createProject);
router.get("/:id", getProject);
router.put("/:id", authenticate, updateProject);
router.post("/:id/comments", authenticate, addComment);
router.post("/:id/rating", authenticate, rateProject);

export default router;
