import mongoose from "mongoose";

export const connectDatabase = async () => {
  const connectionString = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/eduverse";
  mongoose.set("strictQuery", true);
  await mongoose.connect(connectionString);
  console.log("MongoDB connected");
};
