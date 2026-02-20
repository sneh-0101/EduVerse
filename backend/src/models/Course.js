import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    type: { type: String, enum: ["tutorial", "pdf", "video"], default: "tutorial" },
    topic: { type: String, enum: ["DSA", "Python", "Web Dev", "Data Science"], required: true },
    contentUrl: String,
    duration: String,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
