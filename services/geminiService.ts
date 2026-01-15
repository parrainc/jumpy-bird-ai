
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getGeminiCommentary = async (score: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The player just scored ${score} points in a Flappy Bird style game before crashing. Write a short, funny, and slightly sassy "Game Over" message from the perspective of the bird. Keep it under 20 words.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });

    return response.text || "Ouch! That pipe didn't move, did it?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return score > 10 ? "Impressive flight, commander!" : "Gravity is a harsh mistress.";
  }
};
