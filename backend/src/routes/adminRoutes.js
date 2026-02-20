import { Router } from "express";
import { authenticate, authorizeAdmin } from "../middlewares/auth.js";
import {
  getDashboard,
  listStudents,
  updateStudentStatus,
  moderateProject,
  updateCourse
} from "../controllers/adminController.js";

const router = Router();

router.use(authenticate, authorizeAdmin);
router.get("/dashboard", getDashboard);
router.get("/students", listStudents);
router.patch("/students/:id/status", updateStudentStatus);
router.patch("/projects/:id/moderate", moderateProject);
router.patch("/courses/:id", updateCourse);

export default router;
