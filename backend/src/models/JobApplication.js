import mongoose from "mongoose";

const jobApplicationSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    resumeUrl: String,
    status: { type: String, enum: ["applied", "review", "accepted", "rejected"], default: "applied" }
  },
  { timestamps: true }
);

export default mongoose.model("JobApplication", jobApplicationSchema);
