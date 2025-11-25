import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Generate AI-optimized resume and cover letter
 * @param {string} resumeText - User's existing resume text
 * @param {string} jobDescription - Job description for optimization
 * @returns {Promise<{ resume: string, coverLetter: string }>}
 */
export const generateAIResume = async (resumeText, jobDescription) => {
  try {
    // 🧩 Step 1: Create a clear, structured prompt
    const prompt = `
You are a professional resume and career expert.
Optimize the following resume text for the given job description.
Then, generate a short, personalized cover letter.

### Job Description:
${jobDescription}

### User Resume:
${resumeText}

### Output Format:
- Optimized Resume Text:
- Cover Letter:
`;

    // 🧩 Step 2: Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // or "gpt-4-turbo" if available
      messages: [
        {
          role: "system",
          content:
            "You are an AI that helps users improve resumes and write professional cover letters.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 1200,
    });

    const output = completion.choices[0].message.content;

    // 🧩 Step 3: Extract both parts from response
    const [optimizedResume, coverLetter] = output.split("Cover Letter:");

    return {
      resume: optimizedResume?.replace("Optimized Resume Text:", "").trim(),
      coverLetter: coverLetter?.trim(),
    };
  } catch (error) {
    console.error("❌ Error generating AI resume:", error);
    throw new Error("Failed to generate AI content. Please try again.");
  }
};
