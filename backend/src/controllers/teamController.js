import Team from "../models/Team.js";

export const createTeam = async (req, res) => {
  const team = await Team.create({
    name: req.body.name,
    description: req.body.description,
    owner: req.user._id,
    members: [req.user._id]
  });
  return res.status(201).json(team);
};

export const inviteMember = async (req, res) => {
  const team = await Team.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { members: req.body.memberId } },
    { new: true }
  );
  if (!team) return res.status(404).json({ message: "Team not found" });
  return res.json(team);
};

export const listTeams = async (req, res) => {
  const teams = await Team.find({ members: req.user._id }).populate("members", "fullName");
  return res.json(teams);
};
