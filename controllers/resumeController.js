import Resume from "../models/Resume.js";
import { generateAIResume } from "../services/openaiService.js";

export const createResume = async (req, res) => {
  try {
    const { jobDescription, resumeText } = req.body;
    const aiData = await generateAIResume(resumeText, jobDescription);

    const resume = await Resume.create({
      userId: req.user._id,
      jobDescription,
      aiOptimizedText: aiData.resume,
      coverLetter: aiData.coverLetter,
    });

    res.status(201).json(resume);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
