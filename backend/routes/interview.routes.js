import express from 'express';
import { createInterview, submitInterviewAnswers, getInterviewHistory, getInterviewDetails, getCareerRoadmap, deleteInterview } from '../controllers/interview.controller.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.post('/create', protect, createInterview);
router.post('/submit', protect, submitInterviewAnswers);
router.get('/history', protect, getInterviewHistory);
router.get('/roadmap', protect, getCareerRoadmap);
router.delete('/:id', protect, deleteInterview);
router.get('/:id', protect, getInterviewDetails);

export default router;

