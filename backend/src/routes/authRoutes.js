import { Router } from "express";
import {
  register,
  login,
  requestPasswordReset,
  confirmPasswordReset
} from "../controllers/authController.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", requestPasswordReset);
router.post("/reset-password", confirmPasswordReset);

export default router;
