import mongoose from "mongoose";

const challengeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    cadence: { type: String, enum: ["daily", "weekly", "monthly"], required: true },
    startDate: Date,
    endDate: Date,
    leaderboard: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        score: { type: Number, default: 0 }
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Challenge", challengeSchema);
