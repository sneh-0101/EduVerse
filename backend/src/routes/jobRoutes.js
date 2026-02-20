import { Router } from "express";
import { authenticate, authorizeAdmin } from "../middlewares/auth.js";
import { listJobs, createJob, applyJob } from "../controllers/jobController.js";

const router = Router();

router.get("/", listJobs);
router.post("/", authenticate, authorizeAdmin, createJob);
router.post("/:id/apply", authenticate, applyJob);

export default router;
