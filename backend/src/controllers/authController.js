import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import User from "../models/User.js";
import PasswordReset from "../models/PasswordReset.js";
import { sendOtpEmail } from "../utils/email.js";

const generateToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "dev_secret", {
    expiresIn: "7d"
  });

export const register = async (req, res) => {
  const { fullName, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(409).json({ message: "Email already registered" });
  }
  const user = await User.create({ fullName, email, password });
  return res.status(201).json({
    user: { id: user._id, fullName: user.fullName, email: user.email },
    token: generateToken(user)
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  const match = await user.comparePassword(password);
  if (!match) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  user.lastLoginAt = new Date();
  await user.save();
  return res.json({
    user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role },
    token: generateToken(user)
  });
};

export const requestPasswordReset = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  const otp = uuidv4().slice(0, 6).toUpperCase();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await PasswordReset.findOneAndUpdate(
    { user: user._id },
    { otp, expiresAt },
    { upsert: true, new: true }
  );
  await sendOtpEmail({ to: email, otp });
  return res.json({ message: "OTP sent" });
};

export const confirmPasswordReset = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  const record = await PasswordReset.findOne({ user: user._id });
  if (!record || record.otp !== otp || record.expiresAt < new Date()) {
    return res.status(400).json({ message: "Invalid or expired OTP" });
  }
  user.password = newPassword;
  await user.save();
  await PasswordReset.deleteOne({ _id: record._id });
  return res.json({ message: "Password updated" });
};
