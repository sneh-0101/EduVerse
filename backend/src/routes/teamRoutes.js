import { Router } from "express";
import { authenticate } from "../middlewares/auth.js";
import { createTeam, inviteMember, listTeams } from "../controllers/teamController.js";

const router = Router();

router.get("/", authenticate, listTeams);
router.post("/", authenticate, createTeam);
router.post("/:id/invite", authenticate, inviteMember);

export default router;
