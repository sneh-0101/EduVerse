import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    challenge: { type: mongoose.Schema.Types.ObjectId, ref: "Challenge", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    repoUrl: String,
    demoUrl: String,
    notes: String,
    score: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Submission", submissionSchema);
