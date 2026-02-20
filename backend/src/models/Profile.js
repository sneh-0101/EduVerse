import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true, required: true },
    bio: String,
    skills: [String],
    education: [
      {
        institution: String,
        degree: String,
        field: String,
        startYear: Number,
        endYear: Number
      }
    ],
    achievements: [String],
    certificates: [
      {
        title: String,
        issuer: String,
        url: String
      }
    ],
    socialLinks: {
      github: String,
      linkedin: String,
      instagram: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("Profile", profileSchema);
