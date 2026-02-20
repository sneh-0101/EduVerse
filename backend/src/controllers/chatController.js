import Message from "../models/Message.js";

export const sendMessage = async (req, res) => {
  const message = await Message.create({
    sender: req.user._id,
    recipients: req.body.recipients,
    body: req.body.body,
    room: req.body.room
  });
  return res.status(201).json(message);
};

export const listMessages = async (req, res) => {
  const messages = await Message.find({
    $or: [{ sender: req.user._id }, { recipients: req.user._id }]
  }).sort({ createdAt: -1 });
  return res.json(messages);
};
