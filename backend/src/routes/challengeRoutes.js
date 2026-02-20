import { Router } from "express";
import { authenticate, authorizeAdmin } from "../middlewares/auth.js";
import {
  listChallenges,
  createChallenge,
  submitChallenge,
  getLeaderboard
} from "../controllers/challengeController.js";

const router = Router();

router.get("/", listChallenges);
router.post("/", authenticate, authorizeAdmin, createChallenge);
router.post("/:id/submissions", authenticate, submitChallenge);
router.get("/:id/leaderboard", getLeaderboard);

export default router;
