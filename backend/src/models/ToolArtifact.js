import mongoose from "mongoose";

const toolArtifactSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["resume", "portfolio", "cover-letter", "quiz"], required: true },
    title: String,
    content: mongoose.Schema.Types.Mixed,
    score: Number
  },
  { timestamps: true }
);

export default mongoose.model("ToolArtifact", toolArtifactSchema);
