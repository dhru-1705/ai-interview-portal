import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  role: { type: String, required: true },
  skills: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

export const Question = mongoose.model('Question', QuestionSchema);
