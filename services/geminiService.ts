
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateSafetyInsights = async (category: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 3 detailed safety educational entries for the category: ${category}. 
    Focus on daily human activities, identifying hidden hazards, potential near-miss scenarios, and dangerous actions.
    Ensure content is strictly educational, non-violent, and excludes any graphic injury descriptions.
    Focus on prevention and awareness.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            category: { type: Type.STRING },
            activity: { type: Type.STRING },
            hazardDescription: { type: Type.STRING },
            nearMissScenario: { type: Type.STRING },
            mitigationSteps: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            riskLevel: { type: Type.STRING }
          },
          required: ["id", "category", "activity", "hazardDescription", "nearMissScenario", "mitigationSteps", "riskLevel"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse safety insights", e);
    return [];
  }
};
