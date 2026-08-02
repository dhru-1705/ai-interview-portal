import { callGemini } from '../services/ai.service.js';
import { questionPrompt } from '../prompts/question.prompt.js';
import { evaluationPrompt } from '../prompts/evaluation.prompt.js';
import { roadmapPrompt } from '../prompts/roadmap.prompt.js';
import { Interview } from '../models/Interview.js';

export const createInterview = async (req, res) => {
  const { role, type, difficulty, skills, company } = req.body;

  try {
    // 1. Fetch previously generated questions for the user to prevent duplication
    const pastInterviews = await Interview.find({ user: req.user._id, role });
    const previousQuestionsArray = pastInterviews.flatMap(i => i.questions);
    const previousQuestionsText = previousQuestionsArray.length > 0 
      ? previousQuestionsArray.map(q => `- ${q}`).join('\n') 
      : 'None';

    // 2. Format custom system prompts
    const formattedPrompt = questionPrompt
      .replace('${role}', role)
      .replace('${experience}', '4') // Default mockup profile years
      .replace('${difficulty}', difficulty)
      .replace('${skills}', skills.join(', '))
      .replace('${company}', company || 'General')
      .replace('${previousQuestions}', previousQuestionsText);

    // 3. Request Gemini for unique list
    const questionsList = await callGemini(formattedPrompt);

    const interview = await Interview.create({
      user: req.user._id,
      role,
      type,
      difficulty,
      skills,
      company,
      questions: questionsList,
      answers: [],
      evaluations: []
    });

    return res.status(201).json(interview);
  } catch (error) {
    console.error('Error in createInterview:', error);
    return res.status(500).json({ message: error.message });
  }
};

export const submitInterviewAnswers = async (req, res) => {
  const { interviewId, answers } = req.body;

  try {
    const interview = await Interview.findById(interviewId);
    if (!interview) {
      return res.status(404).json({ message: 'Interview session not found' });
    }

    // Build QA text matching the evaluation prompt requirements
    const qaText = interview.questions.map((q, idx) => {
      const ans = answers[idx] || 'No answer provided.';
      return `[Question ${idx + 1}]: ${q}\n[Candidate Answer]: ${ans}`;
    }).join('\n\n');

    const formattedPrompt = evaluationPrompt.replace('${qaText}', qaText);
    const evalResults = await callGemini(formattedPrompt);

    interview.answers = interview.questions.map((_, idx) => answers[idx] || 'No answer provided.');
    interview.evaluations = evalResults;

    const totalScore = evalResults.reduce((sum, e) => sum + (e.overallScore || 0), 0);
    interview.overallScore = Math.round(totalScore / interview.questions.length);

    await interview.save();
    return res.json(interview);
  } catch (error) {
    console.error('Error in submitInterviewAnswers:', error);
    return res.status(500).json({ message: error.message });
  }
};

export const getInterviewHistory = async (req, res) => {
  try {
    const interviews = await Interview.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.json(interviews);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getInterviewDetails = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);
    if (!interview) {
      return res.status(404).json({ message: 'Interview session not found' });
    }
    return res.json(interview);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getCareerRoadmap = async (req, res) => {
  try {
    const pastInterviews = await Interview.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(3);
    const weaknesses = pastInterviews.flatMap(i => i.evaluations.flatMap(e => e.weaknesses || []));
    
    if (weaknesses.length === 0) {
      weaknesses.push('No custom interview records discovered yet. Focus on building advanced system design and react workflows.');
    }

    const formattedPrompt = roadmapPrompt.replace('${gapsText}', weaknesses.join('\n'));
    const roadmap = await callGemini(formattedPrompt);
    return res.json(roadmap);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deleteInterview = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);
    if (!interview) {
      return res.status(404).json({ message: 'Interview session not found' });
    }
    
    // Check ownership
    if (interview.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this interview' });
    }

    await Interview.findByIdAndDelete(req.params.id);
    return res.json({ message: 'Interview session deleted successfully' });
  } catch (error) {
    console.error('Error in deleteInterview:', error);
    return res.status(500).json({ message: error.message });
  }
};

