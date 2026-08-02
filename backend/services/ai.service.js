import { GoogleGenerativeAI } from '@google/generative-ai';

export const callGemini = async (promptText) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY environment variable is not set');
  }

  const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = ai.getGenerativeModel({ model: 'gemini-flash-latest' });
  
  const result = await model.generateContent(promptText);
  const response = await result.response;
  let text = response.text();

  // Strip possible markdown wrapping if the AI outputs markdown format
  if (text.startsWith('```json')) {
    text = text.substring(7);
  }
  if (text.startsWith('```')) {
    text = text.substring(3);
  }
  if (text.endsWith('```')) {
    text = text.substring(0, text.length - 3);
  }

  return JSON.parse(text.trim());
};
