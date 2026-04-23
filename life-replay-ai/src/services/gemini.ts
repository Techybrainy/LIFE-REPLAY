import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export interface AIResult {
  narrative: string;
  scenarios: string[];
  emotionalInsight: string;
  productivityInsight: string;
}

export const processEntry = async (content: string, tags: string[]): Promise<AIResult> => {
  const prompt = `
    Analyze this journal entry:
    Content: ${content}
    Tags: ${tags.join(', ')}

    Task:
    1. Rewrite this day as a compelling narrative story (3rd person).
    2. Generate 3 alternate "what if" scenarios based on the decisions or events mentioned.
    3. Provide emotional analysis insight.
    4. Provide productivity feedback insight.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          narrative: { type: Type.STRING },
          scenarios: { type: Type.ARRAY, items: { type: Type.STRING } },
          emotionalInsight: { type: Type.STRING },
          productivityInsight: { type: Type.STRING }
        },
        required: ["narrative", "scenarios", "emotionalInsight", "productivityInsight"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as AIResult;
};
