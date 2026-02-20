import { Router } from "express";
import { authenticate } from "../middlewares/auth.js";
import { createArtifact, listArtifacts } from "../controllers/toolController.js";

const router = Router();

router.get("/artifacts", authenticate, listArtifacts);
router.post("/artifacts", authenticate, createArtifact);

export default router;
