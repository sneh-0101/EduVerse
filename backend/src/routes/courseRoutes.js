import { Router } from "express";
import { authenticate, authorizeAdmin } from "../middlewares/auth.js";
import { listCourses, createCourse, updateCourse } from "../controllers/courseController.js";

const router = Router();

router.get("/", listCourses);
router.post("/", authenticate, authorizeAdmin, createCourse);
router.put("/:id", authenticate, authorizeAdmin, updateCourse);

export default router;
