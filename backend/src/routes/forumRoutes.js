import { Router } from "express";
import { authenticate } from "../middlewares/auth.js";
import { listQuestions, askQuestion, answerQuestion } from "../controllers/forumController.js";

const router = Router();

router.get("/questions", listQuestions);
router.post("/questions", authenticate, askQuestion);
router.post("/questions/:id/answers", authenticate, answerQuestion);

export default router;
