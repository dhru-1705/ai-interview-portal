import mongoose from 'mongoose';

const InterviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  role: { type: String, required: true },
  type: { type: String, required: true },
  difficulty: { type: String, required: true },
  skills: [{ type: String }],
  company: { type: String, default: '' },
  questions: [{ type: String }],
  answers: [{ type: String }],
  evaluations: [{
    technicalScore: Number,
    communicationScore: Number,
    grammarScore: Number,
    problemSolvingScore: Number,
    overallScore: Number,
    strengths: [String],
    weaknesses: [String],
    improvements: [String],
    modelAnswer: String
  }],
  overallScore: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export const Interview = mongoose.model('Interview', InterviewSchema);
