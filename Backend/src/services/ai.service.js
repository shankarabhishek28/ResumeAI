const { GoogleGenAI } = require('@google/genai');
const { z } = require("zod");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY
});

const interviewReportSchema = z.object({
    matchScore: z.number().min(0).max(100).describe("The match score percentage (0-100) of candidate's suitability for the job description"),
    technicalQuestion: z.array(z.object({
        question: z.string().describe("The technical question that the candidate should answer"),
        intention: z.string().describe("The intention of the question"),
        answer: z.string().describe("How the candidate should answer the question, what points to cover, what to avoid, what approach to take")
    })).describe("A list of technical questions that the candidate should answer, along with the intention of the question and the sample answer"),
    behavioralQuestion: z.array(z.object({
        question: z.string().describe("The behavioral question that the candidate should answer"),
        intention: z.string().describe("The intention of the question"),
        answer: z.string().describe("How the candidate should answer the question, what points to cover, what to avoid, what approach to take")
    })).describe("A list of behavioral questions that the candidate should answer, along with the intention of the question and the sample answer"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill that the candidate should improve"),
        severity: z.enum(["Low", "Medium", "High"]).describe("The severity of the skill gap")
    })).describe("A list of skill gaps that the candidate should improve, along with the severity of the skill gap"),
    preperationPlan: z.array(z.object({
        day: z.number().describe("The day of the preperation plan"),
        focus: z.string().describe("The focus of the preperation plan"),
        tasks: z.array(z.string()).describe("A list of tasks that the candidate should complete")
    })).describe("A list of preperation plans that the candidate should follow, along with the day and the focus"),
    title: z.string().describe("The title of the job for which interview report is generated")
}).describe("The interview report schema for the candidate");

const interviewReportJsonSchema = z.toJSONSchema(interviewReportSchema, {
    target: 'openapi-3.0',
    reused: 'inline'
});

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-lite',
        contents: `
        Generate an interview report for the following candidate:
        Resume: ${resume}
        Self Description: ${selfDescription}
        Job Description: ${jobDescription}
        `,
        config: {
            responseMimeType: 'application/json',
            responseJsonSchema: interviewReportJsonSchema
        }
    });

    const raw = JSON.parse(response.text);
    const validated = interviewReportSchema.parse(raw);

    console.log(validated);
    return validated;
}

module.exports = generateInterviewReport;
