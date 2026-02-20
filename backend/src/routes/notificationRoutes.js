import { Router } from "express";
import { authenticate } from "../middlewares/auth.js";
import { listNotifications, markRead } from "../controllers/notificationController.js";

const router = Router();

router.get("/", authenticate, listNotifications);
router.patch("/:id/read", authenticate, markRead);

export default router;
