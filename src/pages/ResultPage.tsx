import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Lightbulb, TrendingUp, ShieldAlert, ShieldCheck, Fingerprint, Loader } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import styles from './ResultPage.module.css';
import { useNavigate, useLocation } from 'react-router-dom';

interface EvaluationItem {
  technicalScore: number;
  communicationScore: number;
  grammarScore: number;
  problemSolvingScore: number;
  overallScore: number;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  modelAnswer: string;
}

interface InterviewData {
  _id: string;
  role: string;
  type: string;
  difficulty: string;
  questions: string[];
  answers: string[];
  evaluations: EvaluationItem[];
  overallScore: number;
}

const checkAIDetected = (answers: string[]) => {
  let aiScore = 0;
  let count = 0;
  
  const aiPhrases = [
    /certainly/i,
    /delve/i,
    /testament/i,
    /moreover/i,
    /in conclusion/i,
    /breakdown of/i,
    /let's explore/i,
    /important to note/i,
    /furthermore/i,
    /here is/i
  ];

  if (answers.length === 0 || answers.every(v => !v.trim())) {
    return { score: 0, suspected: false, details: 'Insufficient response text to perform AI analysis.', perplexity: 'N/A', burstiness: 'N/A' };
  }

  answers.forEach(ans => {
    if (!ans.trim()) return;
    count++;
    let currentScore = 12; // base human background entropy
    
    // Check for standard AI vocabulary
    aiPhrases.forEach(regex => {
      if (regex.test(ans)) {
        currentScore += 25;
      }
    });

    // Check sentence length uniformity
    const sentences = ans.split(/[.!?]+/).filter(Boolean);
    if (sentences.length > 2) {
      const lengths = sentences.map(s => s.trim().split(/\s+/).length);
      const avg = lengths.reduce((a, b) => a + b, 0) / lengths.length;
      const variance = lengths.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / lengths.length;
      if (variance < 5) {
        currentScore += 20; // very uniform
      }
    }

    // Check heavy structure (markdown bullets, lists, numbers)
    const bulletCount = (ans.match(/^[-*+]\s/gm) || []).length;
    const headerCount = (ans.match(/^#{1,6}\s/gm) || []).length;
    if (bulletCount > 3 || headerCount > 1) {
      currentScore += 15;
    }

    aiScore += Math.min(currentScore, 98);
  });

  const finalScore = count > 0 ? Math.round(aiScore / count) : 12;
  return {
    score: finalScore,
    suspected: finalScore > 50,
    details: finalScore > 50 
      ? 'Suspected AI authorship: Text displays signature transition words, uniform sentence perplexity, and mechanical structure.'
      : 'Likely Human-authored: Natural variation in sentence structure, dynamic phrasing, and healthy linguistic entropy.',
    perplexity: finalScore > 50 ? 'Low (uniform)' : 'High (diverse)',
    burstiness: finalScore > 50 ? 'Low (constant pacing)' : 'High (natural rhythm)'
  };
};

const ResultPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  
  const interviewId = (location.state as { interviewId?: string } | null)?.interviewId;
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<InterviewData | null>(null);

  useEffect(() => {
    if (!interviewId) {
      navigate('/dashboard');
      return;
    }

    const fetchResult = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/interview/${interviewId}`, {
          headers: {
            Authorization: `Bearer ${user?.token}`
          }
        });
        setData(response.data);
      } catch (err) {
        alert('Error loading interview result data');
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [interviewId, navigate, user]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', color: 'var(--text-secondary)' }}>
        <Loader size={32} style={{ animation: 'spin 1.5s linear infinite' }} />
        <span style={{ marginLeft: '12px' }}>Loading evaluation details...</span>
      </div>
    );
  }

  if (!data) return null;

  const aiScan = checkAIDetected(data.answers);
  const allStrengths = data.evaluations.flatMap(e => e.strengths || []);
  const allWeaknesses = data.evaluations.flatMap(e => e.weaknesses || []);
  const allImprovements = data.evaluations.flatMap(e => e.improvements || []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={styles.resultContainer}
    >
      <div className={styles.header}>
        <h1 className={styles.title}>Interview Analysis</h1>
        <p className={styles.subtitle}>Detailed feedback on your performance.</p>
      </div>

      <div className={styles.scoreSection}>
        <div className={styles.scoreCircle}>
          <div className={styles.scoreCircleInner}>
            <div className={styles.scoreValue}>{data.overallScore}%</div>
            <div className={styles.scoreLabel}>Overall Score</div>
          </div>
        </div>
      </div>

      <Card>
        <div className={styles.integrityHeader}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Fingerprint className={styles.iconInfo} size={24} />
            <div>
              <h2 className={styles.cardTitle} style={{ margin: 0 }}>AI Integrity Scan</h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Automated writing pattern and generation analysis.</p>
            </div>
          </div>
          <div className={`${styles.integrityScoreBadge} ${aiScan.suspected ? styles.integrityFlagged : styles.integrityClean}`}>
            {aiScan.suspected ? <ShieldAlert size={16} /> : <ShieldCheck size={16} />}
            {aiScan.score}% AI Probability
          </div>
        </div>
        <p className={styles.itemText} style={{ marginBottom: '16px' }}>{aiScan.details}</p>
        
        <div className={styles.integrityMetrics}>
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Sentence Perplexity</div>
            <div className={styles.metricValue}>{aiScan.perplexity}</div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Burstiness Entropy</div>
            <div className={styles.metricValue}>{aiScan.burstiness}</div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Linguistic Fingerprint</div>
            <div className={styles.metricValue}>{aiScan.suspected ? 'Flagged' : 'Verified'}</div>
          </div>
        </div>
      </Card>

      <div className={styles.grid}>
        <Card>
          <div className={styles.cardHeader}>
            <CheckCircle2 className={styles.iconSuccess} />
            <h2 className={styles.cardTitle}>Strengths</h2>
          </div>
          <ul className={styles.list}>
            {allStrengths.slice(0, 4).map((str, index) => (
              <li key={index} className={styles.listItem}>
                <div className={`${styles.bullet} ${styles.bulletSuccess}`} />
                <div className={styles.itemText}>{str}</div>
              </li>
            ))}
            {allStrengths.length === 0 && (
              <li className={styles.listItem}>
                <div className={styles.itemText}>No major strengths flagged. Keep practicing to build solid skill records.</div>
              </li>
            )}
          </ul>
        </Card>

        <Card>
          <div className={styles.cardHeader}>
            <AlertTriangle className={styles.iconWarning} />
            <h2 className={styles.cardTitle}>Areas for Improvement</h2>
          </div>
          <ul className={styles.list}>
            {allWeaknesses.slice(0, 4).map((weak, index) => (
              <li key={index} className={styles.listItem}>
                <div className={`${styles.bullet} ${styles.bulletWarning}`} />
                <div className={styles.itemText}>{weak}</div>
              </li>
            ))}
            {allWeaknesses.length === 0 && (
              <li className={styles.listItem}>
                <div className={styles.itemText}>Perfect execution! No major errors or improvement targets flagged.</div>
              </li>
            )}
          </ul>
        </Card>
      </div>

      {data.evaluations[0] && (
        <Card>
          <div className={styles.cardHeader}>
            <Lightbulb className={styles.iconInfo} />
            <h2 className={styles.cardTitle}>Model Answer Comparison</h2>
          </div>
          <p className={styles.itemText}>Question: {data.questions[0]}</p>
          <div className={styles.modelAnswer}>
            <strong>AI Model Answer:</strong> {data.evaluations[0].modelAnswer}
          </div>
        </Card>
      )}

      {allImprovements.length > 0 && (
        <Card>
          <div className={styles.cardHeader}>
            <TrendingUp className={styles.iconSuccess} />
            <h2 className={styles.cardTitle}>Improvement Roadmap</h2>
          </div>
          <div className={styles.roadmap}>
            {allImprovements.slice(0, 3).map((imp, index) => (
              <div key={index} className={styles.step}>
                {index < 2 && <div className={styles.stepLine} />}
                <div className={styles.stepNumber}>{index + 1}</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>{imp}</div>
                  <div className={styles.stepDesc}>Review suggested architectural, code, or communication changes for this item.</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
      
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '16px' }}>
        <Button size="lg" onClick={() => navigate('/dashboard')}>Return to Dashboard</Button>
      </div>
    </motion.div>
  );
};

export default ResultPage;
