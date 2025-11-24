import { GoogleGenAI, Type, Schema } from "@google/genai";

// Initialize Gemini Client
// @ts-ignore: process.env is assumed to be available
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Define the response schema for structured output
const translationSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    classical: {
      type: Type.STRING,
      description: "The translation in Classical Chinese (文言文). Keep it concise, elegant, and poetic.",
    },
    pinyin: {
      type: Type.STRING,
      description: "Pinyin for the Classical Chinese text.",
    },
    explanation: {
      type: Type.STRING,
      description: "A brief explanation of the translation choice or the idiom used.",
    },
  },
  required: ["classical", "pinyin", "explanation"],
};

export const translateToClassical = async (text: string): Promise<{ classical: string; pinyin: string; explanation: string }> => {
  if (!text.trim()) {
    throw new Error("Input text is empty");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Translate the following Modern Chinese text into Classical Chinese (文言文). 
      Text: "${text}"
      
      Requirements:
      1. Use elegant, traditional phrasing.
      2. Be concise.
      3. Provide the output in JSON format matching the schema.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: translationSchema,
        systemInstruction: "You are a wise scholar from ancient China. You specialize in translating modern vernacular into elegant Classical Chinese.",
        temperature: 0.3, // Lower temperature for more deterministic/faithful translations
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response from Gemini");
    }

    const parsed = JSON.parse(resultText);
    return parsed;

  } catch (error) {
    console.error("Gemini Translation Error:", error);
    throw error;
  }
};