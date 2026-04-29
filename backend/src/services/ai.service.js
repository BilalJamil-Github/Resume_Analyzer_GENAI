const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");

const Groq = require("groq-sdk");

const ai = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
}) {
  const prompt = `
You are an expert technical interviewer.

Generate an interview report for the candidate using:

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

Return ONLY valid JSON with this exact structure:
Return title as a string, not an array
{
  "title": string,
  "matchScore": number (0-100),

  "technicalQuestions": [
    {
      "question": string,
      "intention": string,
      "answer": string
    }
     
  ],

  "behavioralQuestions": [
    {
      "question": string,
      "intention": string,
      "answer": string
    }
  ],

  "skillGaps": [
    {
      "skill": string,
      "severity": "low" | "medium" | "high"
    }
  ],

  "preparationPlan": [
    {
      "day": number,
      "focus": string,
      "tasks": [string]
    }
  ],

  "title":[
     {
      The title of the job for which interview report is generated.
     }
  ],

  "keyInsights" : [3 key insights like in which i m smart , type: String , {each key insights should be 3 to 4 word like "good Java Knowledge"}]
}

Rules:
- No markdown, no explanation, no backticks
- matchScore must be realistic (0-100)
- technicalQuestions must be role-specific
- behavioralQuestions must use STAR-style answers
- skillGaps must compare resume vs job
- preparationPlan must be practical and actionable
- Output must be valid JSON only
- Explain everything in details
- Must add the title of the job for interview report
`;

  async function listModels() {
    const res = await ai.models.list();
    console.log(res);
  }

  listModels();

  try {
    const response = await ai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: `
${prompt}

IMPORTANT:
Return ONLY valid JSON.
No markdown, no explanation, no backticks.
        `,
        },
      ],
      temperature: 0.7,
    });

    const text = response.choices[0].message.content;
    return JSON.parse(text);
  } catch (err) {
    console.error("Groq Error:", err);

    throw new Error(
      "AI service temporarily unavailable. Please try again later.",
    );
  }
}

module.exports = { generateInterviewReport };
