import { Router } from "express";
import { authenticate } from "../middlewares/auth.js";
import {
  careerRecommendations,
  resumeReview,
  projectIdeas,
  mentorChat
} from "../controllers/aiController.js";

const router = Router();

router.get("/career", authenticate, careerRecommendations);
router.post("/resume-review", authenticate, resumeReview);
router.post("/project-ideas", authenticate, projectIdeas);
router.post("/mentor-chat", authenticate, mentorChat);

export default router;
