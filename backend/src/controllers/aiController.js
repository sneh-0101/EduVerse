export const careerRecommendations = async (_req, res) => {
  return res.json({
    skills: ["React", "Node.js", "MongoDB"],
    courses: ["Full Stack Web Dev", "System Design"],
    trendingTech: ["AI Agents", "Edge Computing"]
  });
};

export const resumeReview = async (req, res) => {
  return res.json({
    score: 82,
    improvements: ["Quantify impact", "Add keywords from target role"],
    notes: req.body.content ? "Resume analyzed" : "No resume provided"
  });
};

export const projectIdeas = async (req, res) => {
  return res.json({
    idea: "Campus sustainability tracker",
    techStack: ["Next.js", "MongoDB", "Mapbox"],
    features: ["CO2 dashboard", "Community challenges", "Leaderboards"],
    prompt: req.body.prompt || null
  });
};

export const mentorChat = async (req, res) => {
  return res.json({
    response: "Focus on building a solid project portfolio and practice DSA daily.",
    message: req.body.message
  });
};
