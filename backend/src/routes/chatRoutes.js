import { Router } from "express";
import { authenticate } from "../middlewares/auth.js";
import { sendMessage, listMessages } from "../controllers/chatController.js";

const router = Router();

router.get("/", authenticate, listMessages);
router.post("/", authenticate, sendMessage);

export default router;
