import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sun, Moon, ArrowRight, Sparkles, CheckCircle2, Brain, Activity, FileText, Layout } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import styles from './LandingPage.module.css';

interface LandingPageProps {
  toggleTheme: () => void;
  theme: 'light' | 'dark';
}

const features = [
  {
    icon: Brain,
    title: 'AI Mock Interviews',
    desc: 'Practice technical, behavioral, and system design questions tailored to your target job profile, difficulty level, and company standard.',
    color: '#6366F1'
  },
  {
    icon: Activity,
    title: 'Real-Time Evaluation',
    desc: 'Receive immediate analytical feedback on your replies, evaluate grammar, confidence levels, and how well you apply the STAR framework.',
    color: '#10B981'
  },
  {
    icon: FileText,
    title: 'ATS Resume Analyzer',
    desc: 'Upload your CV to automatically scan for role keywords, identify qualification gaps, and calculate your target compatibility score.',
    color: '#3B82F6'
  },
  {
    icon: Layout,
    title: 'Progress Visualizer',
    desc: 'Monitor your preparation progress through granular scoring indexes, track your historic achievements, and maintain study streaks.',
    color: '#F59E0B'
  }
];

const LandingPage: React.FC<LandingPageProps> = ({ toggleTheme, theme }) => {
  const navigate = useNavigate();
  const featuresRef = useRef<HTMLDivElement>(null);

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={styles.landing}>
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <div className={styles.logoMark} />
          <span className={styles.logoText}>Aura</span>
        </div>
        <div className={styles.navActions}>
          <button 
            className="iconButton" 
            onClick={toggleTheme}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Button variant="ghost" onClick={() => navigate('/dashboard')}>Sign In</Button>
          <Button onClick={() => navigate('/setup')}>Get Started</Button>
        </div>
      </nav>

      <main className={styles.hero}>
        <div className={styles.heroBackground} />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={styles.badge}
        >
          <span>New</span> Aura 2.0 is now live
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={styles.title}
        >
          Master your next interview with AI.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={styles.subtitle}
        >
          Experience hyper-realistic mock interviews tailored to your role. Receive actionable feedback, improve your communication, and land your dream job.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className={styles.heroActions}
        >
          <Button size="lg" onClick={() => navigate('/setup')}>
            Start Interview <ArrowRight size={18} style={{ marginLeft: 8 }} />
          </Button>
          <Button variant="secondary" size="lg" onClick={scrollToFeatures}>
            Explore Features
          </Button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className={styles.mockupContainer}
        >
          <div style={{
            width: '100%',
            height: '500px',
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-xl)',
            overflow: 'hidden',
            display: 'flex'
          }} className={styles.mockupImage}>
            {/* Mockup Sidebar */}
            <div style={{ width: '200px', borderRight: '1px solid var(--border-light)', padding: '24px' }}>
               <div style={{ width: '100%', height: '24px', background: 'var(--bg-secondary)', borderRadius: '4px', marginBottom: '24px' }} />
               <div style={{ width: '100%', height: '16px', background: 'var(--bg-secondary)', borderRadius: '4px', marginBottom: '16px' }} />
               <div style={{ width: '80%', height: '16px', background: 'var(--bg-secondary)', borderRadius: '4px', marginBottom: '16px' }} />
               <div style={{ width: '90%', height: '16px', background: 'var(--bg-secondary)', borderRadius: '4px' }} />
            </div>
            {/* Mockup Content */}
            <div style={{ flex: 1, padding: '32px' }}>
               <div style={{ width: '200px', height: '32px', background: 'var(--bg-secondary)', borderRadius: '8px', marginBottom: '32px' }} />
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                  <div style={{ height: '150px', background: 'var(--bg-secondary)', borderRadius: '12px' }} />
                  <div style={{ height: '150px', background: 'var(--bg-secondary)', borderRadius: '12px' }} />
               </div>
            </div>
          </div>

          <Card variant="glass" className={`${styles.floatingCard} ${styles.floatingCard1}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ background: 'var(--accent-light)', color: 'var(--accent)', padding: '8px', borderRadius: '8px' }}>
                <Sparkles size={20} />
              </div>
              <span style={{ fontWeight: 600 }}>AI Feedback</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>"Excellent use of the STAR method."</p>
          </Card>

          <Card variant="glass" className={`${styles.floatingCard} ${styles.floatingCard2}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', padding: '8px', borderRadius: '8px' }}>
                <CheckCircle2 size={20} />
              </div>
              <span style={{ fontWeight: 600 }}>Score Improved</span>
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>+15%</div>
          </Card>
        </motion.div>
      </main>

      <section ref={featuresRef} className={styles.featuresSection}>
        <div className={styles.featuresHeader}>
          <span className={styles.featuresSub}>Why Choose Aura</span>
          <h2 className={styles.featuresTitle}>Elevate your interview preparation</h2>
          <p className={styles.featuresDesc}>
            Our comprehensive suite of artificial intelligence tools is engineered to train, analyze, and optimize every aspect of your job interview performance.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {features.map((feat, index) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Card className={styles.featureCard} variant="glass">
                <div 
                  className={styles.featureIcon} 
                  style={{ backgroundColor: `${feat.color}15`, color: feat.color }}
                >
                  <feat.icon size={24} />
                </div>
                <h3 className={styles.featureCardTitle}>{feat.title}</h3>
                <p className={styles.featureCardDesc}>{feat.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
