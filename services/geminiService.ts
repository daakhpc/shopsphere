
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateDescription = async (
  productName: string,
  keywords: string
): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve("AI functionality is disabled. Please configure the API key.");
  }

  const prompt = `Generate a compelling and professional e-commerce product description for a product named "${productName}". 
  Incorporate the following keywords: ${keywords}.
  The description should be exciting, highlight key benefits, and be approximately 50-70 words long. 
  Do not use markdown or special formatting. The output should be a single paragraph of plain text.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating description with Gemini:", error);
    return "Failed to generate AI description. Please try again.";
  }
};
