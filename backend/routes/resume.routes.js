import express from 'express';
import multer from 'multer';
import { analyzeResume, getResumeAnalysisHistory } from '../controllers/resume.controller.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/analyze', protect, upload.single('resume'), analyzeResume);
router.get('/history', protect, getResumeAnalysisHistory);

export default router;
