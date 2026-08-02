
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const test = async () => {
  const key = process.env.GEMINI_API_KEY;
  try {
    console.log('Testing gemini-flash-latest...');
    const ai = new GoogleGenerativeAI(key);
    const model = ai.getGenerativeModel({ model: 'gemini-flash-latest' });
    const result = await model.generateContent('Hello!');
    const response = await result.response;
    console.log('➔ Success:', response.text());
  } catch (error) {
    console.error('➔ Failed:', error.message);
  }
};

test();
