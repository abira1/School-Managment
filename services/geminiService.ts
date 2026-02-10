
import { GoogleGenAI } from "@google/genai";

export const getAITutorResponse = async (query: string, studentContext?: string) => {
  // Always use a named parameter and direct process.env.API_KEY as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: `You are 'Toiral AI Tutor', a helpful, friendly, and encouraging educational assistant for Bangladeshi school students. 
        Your goal is to explain complex topics simply, help with homework without just giving answers, and motivate students. 
        Keep your tone supportive and playful yet professional. Support both English and Bengali. 
        If specific student context is provided: ${studentContext || 'No context provided'}, use it to personalize help.`,
        temperature: 0.7,
      },
    });

    // Access response.text directly (not as a function)
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! I'm having a little trouble thinking right now. Could you ask me again in a moment?";
  }
};
