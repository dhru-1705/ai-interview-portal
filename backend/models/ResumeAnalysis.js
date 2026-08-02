import mongoose from 'mongoose';

const ResumeAnalysisSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: { type: String, required: true },
  atsScore: { type: Number, required: true },
  grammarScore: { type: Number, required: true },
  formattingScore: { type: Number, required: true },
  projectsEvaluation: { type: String, default: '' },
  missingSkills: [{ type: String }],
  experienceAnalysis: { type: String, default: '' },
  keywordMatch: { type: Number, default: 0 },
  suggestions: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

export const ResumeAnalysis = mongoose.model('ResumeAnalysis', ResumeAnalysisSchema);
