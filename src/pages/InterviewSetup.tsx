import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code, MessageSquare, Briefcase, Zap } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import styles from './InterviewSetup.module.css';

import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const interviewTypes = [
  { id: 'technical', title: 'Technical', desc: 'Coding & Architecture', icon: Code },
  { id: 'behavioral', title: 'Behavioral', desc: 'Culture & Soft Skills', icon: MessageSquare },
  { id: 'system', title: 'System Design', desc: 'Scalability & Trade-offs', icon: Briefcase },
  { id: 'rapid', title: 'Rapid Fire', desc: 'Quick Core Concepts', icon: Zap },
];

const availableSkills = [
  'React', 'TypeScript', 'Node.js', 'Python', 'System Design', 'Algorithms',
  'AWS', 'Docker', 'GraphQL', 'SQL', 'CSS/SASS', 'Next.js'
];

const InterviewSetup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [role, setRole] = useState('Frontend Engineer');
  const [company, setCompany] = useState('');
  const [difficulty, setDifficulty] = useState('Mid');
  const [activeType, setActiveType] = useState('technical');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['React', 'TypeScript']);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    const state = location.state as { prefilledRole?: string; prefilledType?: string } | null;
    if (state?.prefilledRole) {
      setRole(state.prefilledRole);
    }
    if (state?.prefilledType) {
      setActiveType(state.prefilledType);
    }
  }, [location]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const response = await axios.post('http://localhost:5000/api/interview/create', {
        role,
        type: activeType,
        difficulty,
        skills: selectedSkills,
        company
      }, {
        headers: {
          Authorization: `Bearer ${user?.token}`
        }
      });

      navigate('/interview', { state: { interview: response.data } });
    } catch (err) {
      alert('Error generating interview questions.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={styles.setupContainer}
    >
      <div className={styles.header}>
        <h1 className={styles.title}>Configure Interview</h1>
        <p className={styles.subtitle}>Customize your AI mock interview experience.</p>
      </div>

      <Card padding="lg">
        <div className={styles.section} style={{ marginBottom: '32px' }}>
          <h2 className={styles.sectionTitle}>Target Role</h2>
          <Input 
            label="Job Title (e.g. Senior Frontend Engineer)" 
            value={role} 
            onChange={(e) => setRole(e.target.value)} 
          />
          <Input 
            label="Company (Optional)" 
            placeholder="e.g. Google, Stripe" 
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
          <Input 
            label="Difficulty Level (e.g. Junior, Mid, Senior)" 
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          />
        </div>

        <div className={styles.section} style={{ marginBottom: '32px' }}>
          <h2 className={styles.sectionTitle}>Interview Type</h2>
          <div className={styles.grid}>
            {interviewTypes.map(type => (
              <div 
                key={type.id}
                className={`${styles.typeCard} ${activeType === type.id ? styles.typeCardActive : ''}`}
                onClick={() => setActiveType(type.id)}
              >
                <div className={styles.iconWrapper}>
                  <type.icon size={24} />
                </div>
                <div>
                  <div className={styles.typeTitle}>{type.title}</div>
                  <div className={styles.typeDesc}>{type.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Focus Skills</h2>
          <div className={styles.skillsContainer}>
            {availableSkills.map(skill => (
              <button
                key={skill}
                className={`${styles.skillChip} ${selectedSkills.includes(skill) ? styles.skillChipActive : ''}`}
                onClick={() => toggleSkill(skill)}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.actions}>
          <Button size="lg" onClick={handleGenerate} disabled={generating}>
            {generating ? 'Generating unique questions...' : 'Generate Interview'}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};

export default InterviewSetup;
