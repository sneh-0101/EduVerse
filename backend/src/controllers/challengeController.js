import Challenge from "../models/Challenge.js";
import Submission from "../models/Submission.js";

export const listChallenges = async (_req, res) => {
  const challenges = await Challenge.find().sort({ startDate: -1 });
  return res.json(challenges);
};

export const createChallenge = async (req, res) => {
  const challenge = await Challenge.create(req.body);
  return res.status(201).json(challenge);
};

export const submitChallenge = async (req, res) => {
  const submission = await Submission.create({
    ...req.body,
    challenge: req.params.id,
    user: req.user._id
  });
  return res.status(201).json(submission);
};

export const getLeaderboard = async (req, res) => {
  const challenge = await Challenge.findById(req.params.id).populate("leaderboard.user", "fullName");
  if (!challenge) return res.status(404).json({ message: "Challenge not found" });
  return res.json(challenge.leaderboard);
};
