import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    location: String,
    website: String,
    logoUrl: String
  },
  { timestamps: true }
);

export default mongoose.model("Company", companySchema);
