import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ChevronRight, ChevronLeft, Save } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import styles from './InterviewPage.module.css';

interface InterviewData {
  _id: string;
  role: string;
  type: string;
  difficulty: string;
  skills: string[];
  questions: string[];
}

const InterviewPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  
  const interview = (location.state as { interview?: InterviewData } | null)?.interview;
  const questions = interview?.questions || [];
  
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45 * 60); // 45 mins
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!interview) {
      navigate('/setup');
    }
  }, [interview, navigate]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleNext = async () => {
    if (!interview) return;

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setSubmitting(true);
      try {
        await axios.post('http://localhost:5000/api/interview/submit', {
          interviewId: interview._id,
          answers: questions.map((_, idx) => answers[idx] || 'No answer provided.')
        }, {
          headers: {
            Authorization: `Bearer ${user?.token}`
          }
        });

        navigate('/result', { state: { interviewId: interview._id, answers } });
      } catch (err) {
        alert('Error submitting final interview answers.');
      } finally {
        setSubmitting(false);
      }
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
    }
  };

  if (!interview) return null;

  return (
    <div className={styles.interviewContainer}>
      <div className={styles.topBar}>
        <div className={styles.progressSection}>
          <span className={styles.questionNumber}>Question {currentIdx + 1} of {questions.length}</span>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill} 
              style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }} 
            />
          </div>
        </div>
        <div className={`${styles.timer} ${timeLeft < 300 ? styles.timerWarning : ''}`}>
          <Clock size={18} />
          {formatTime(timeLeft)}
        </div>
      </div>

      <motion.div
        key={currentIdx}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        <Card className={styles.questionCard}>
          <span className={styles.badge}>{interview.type}</span>
          <h2 className={styles.questionText}>{questions[currentIdx]}</h2>
          
          <div className={styles.editorContainer}>
            <div className={styles.editorToolbar}>
              <button className={styles.toolbarBtn}><strong>B</strong></button>
              <button className={styles.toolbarBtn}><em>I</em></button>
              <button className={styles.toolbarBtn}>{'< >'}</button>
            </div>
            <textarea
              className={styles.textArea}
              placeholder="Type your answer here... You can use markdown."
              value={answers[currentIdx] || ''}
              onChange={(e) => setAnswers(prev => ({ ...prev, [currentIdx]: e.target.value }))}
            />
          </div>
        </Card>
      </motion.div>

      <div className={styles.bottomNav}>
        <Button 
          variant="ghost" 
          onClick={handlePrev} 
          disabled={currentIdx === 0 || submitting}
        >
          <ChevronLeft size={18} style={{ marginRight: 8 }} /> Previous
        </Button>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Button variant="secondary" disabled={submitting}>
            <Save size={18} style={{ marginRight: 8 }} /> Save Draft
          </Button>
          <Button onClick={handleNext} disabled={submitting}>
            {submitting ? 'Evaluating...' : currentIdx === questions.length - 1 ? 'Submit Interview' : 'Next Question'}
            {currentIdx < questions.length - 1 && <ChevronRight size={18} style={{ marginLeft: 8 }} />}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InterviewPage;
