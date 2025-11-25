import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    content: Object, // Store resume content JSON
    jobDescription: String,
    aiOptimizedText: String,
    coverLetter: String,
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);
