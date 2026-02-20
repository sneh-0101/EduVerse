import ForumQuestion from "../models/ForumQuestion.js";
import ForumAnswer from "../models/ForumAnswer.js";

export const listQuestions = async (_req, res) => {
  const questions = await ForumQuestion.find().sort({ createdAt: -1 });
  return res.json(questions);
};

export const askQuestion = async (req, res) => {
  const question = await ForumQuestion.create({ ...req.body, author: req.user._id });
  return res.status(201).json(question);
};

export const answerQuestion = async (req, res) => {
  const answer = await ForumAnswer.create({
    question: req.params.id,
    body: req.body.body,
    author: req.user._id
  });
  return res.status(201).json(answer);
};
