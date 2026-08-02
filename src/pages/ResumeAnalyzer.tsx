import { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileText, CheckCircle } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import styles from './ResumeAnalyzer.module.css';

interface AnalysisResult {
  atsScore: number;
  grammarScore: number;
  formattingScore: number;
  projectsEvaluation: string;
  missingSkills: string[];
  experienceAnalysis: string;
  keywordMatch: number;
  suggestions: string[];
}

export const ResumeAnalyzer = () => {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setAnalyzing(true);

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await axios.post('http://localhost:5000/api/resume/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user?.token}`
        }
      });
      setResult(response.data);
    } catch (err) {
      alert('Error analyzing resume');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Resume ATS Analyzer</h1>
        <p className={styles.subtitle}>Upload your resume for an objective ATS feedback report.</p>
      </div>

      <div className={styles.layout}>
        <Card className={styles.uploadCard}>
          <div className={styles.dropzone}>
            <UploadCloud size={48} className={styles.uploadIcon} />
            <span className={styles.uploadLabel}>Drag and drop your PDF resume here</span>
            <input type="file" accept=".pdf" onChange={handleFileChange} className={styles.fileInput} />
          </div>

          {file && (
            <div className={styles.fileDetails}>
              <FileText size={20} />
              <span>{file.name}</span>
            </div>
          )}

          <Button 
            onClick={handleUpload} 
            disabled={!file || analyzing} 
            fullWidth
            size="lg"
          >
            {analyzing ? 'Analyzing Resume...' : 'Analyze Resume'}
          </Button>
        </Card>

        {result && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={styles.resultContainer}
          >
            <Card>
              <h2 className={styles.sectionTitle}>ATS Score Card</h2>
              <div className={styles.metricsGrid}>
                <div className={styles.scoreMetric}>
                  <span className={styles.metricScore}>{result.atsScore}%</span>
                  <span className={styles.metricLabel}>ATS Compatibility</span>
                </div>
                <div className={styles.scoreMetric}>
                  <span className={styles.metricScore}>{result.grammarScore}%</span>
                  <span className={styles.metricLabel}>Grammar Quality</span>
                </div>
                <div className={styles.scoreMetric}>
                  <span className={styles.metricScore}>{result.formattingScore}%</span>
                  <span className={styles.metricLabel}>Formatting Match</span>
                </div>
              </div>

              <div className={styles.sectionDivider} />

              <div className={styles.textSection}>
                <h3>Projects Evaluation</h3>
                <p>{result.projectsEvaluation}</p>
              </div>

              <div className={styles.textSection}>
                <h3>Missing Critical Skills</h3>
                <div className={styles.chipsContainer}>
                  {result.missingSkills.map(skill => (
                    <span key={skill} className={styles.skillChip}>{skill}</span>
                  ))}
                </div>
              </div>

              <div className={styles.textSection}>
                <h3>Suggestions for Improvement</h3>
                <ul className={styles.suggestionsList}>
                  {result.suggestions.map((suggestion, i) => (
                    <li key={i}>
                      <CheckCircle size={16} className={styles.checkIcon} />
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ResumeAnalyzer;
