import pdfParse from 'pdf-parse';
import { callGemini } from '../services/ai.service.js';
import { resumePrompt } from '../prompts/resume.prompt.js';
import { ResumeAnalysis } from '../models/ResumeAnalysis.js';

export const analyzeResume = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Please upload a PDF resume file.' });
  }

  try {
    const dataBuffer = req.file.buffer;
    const parsedData = await pdfParse(dataBuffer);
    const resumeText = parsedData.text;

    // Construct the resume prompt dynamically
    const formattedPrompt = resumePrompt
      .replace('${resumeText}', resumeText);

    const result = await callGemini(formattedPrompt);

    const analysis = await ResumeAnalysis.create({
      user: req.user._id,
      fileName: req.file.originalname,
      atsScore: result.atsScore,
      grammarScore: result.grammarScore,
      formattingScore: result.formattingScore,
      projectsEvaluation: result.projectsEvaluation,
      missingSkills: result.missingSkills,
      experienceAnalysis: result.experienceAnalysis,
      keywordMatch: result.keywordMatch,
      suggestions: result.suggestions
    });

    return res.status(201).json(analysis);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getResumeAnalysisHistory = async (req, res) => {
  try {
    const analyses = await ResumeAnalysis.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.json(analyses);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
