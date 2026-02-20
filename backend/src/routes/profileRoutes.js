import { Router } from "express";
import { authenticate } from "../middlewares/auth.js";
import { getMyProfile, upsertProfile } from "../controllers/profileController.js";

const router = Router();

router.get("/me", authenticate, getMyProfile);
router.put("/me", authenticate, upsertProfile);

export default router;
