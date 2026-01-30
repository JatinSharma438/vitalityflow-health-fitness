
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getHealthAdvice = async (data: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As a professional health coach, analyze this user's data and provide a short, 3-sentence encouraging summary and one actionable tip. Data: ${JSON.stringify(data)}`,
      config: {
        systemInstruction: "You are VitalityFlow AI, a supportive and expert health coach. Keep advice scientific yet accessible. Never give medical diagnoses.",
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Keep pushing towards your goals! Every step counts in your fitness journey.";
  }
};
