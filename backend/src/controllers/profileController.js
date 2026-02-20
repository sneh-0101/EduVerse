import Profile from "../models/Profile.js";

export const getMyProfile = async (req, res) => {
  const profile = await Profile.findOne({ user: req.user._id }).populate("user", "fullName email avatarUrl");
  if (!profile) {
    return res.status(404).json({ message: "Profile not found" });
  }
  return res.json(profile);
};

export const upsertProfile = async (req, res) => {
  const payload = {
    bio: req.body.bio,
    skills: req.body.skills,
    education: req.body.education,
    achievements: req.body.achievements,
    certificates: req.body.certificates,
    socialLinks: req.body.socialLinks
  };
  const profile = await Profile.findOneAndUpdate(
    { user: req.user._id },
    { user: req.user._id, ...payload },
    { new: true, upsert: true }
  );
  return res.json(profile);
};
