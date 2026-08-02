import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Target, Award, Clock } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, PieChart, Pie, Cell } from 'recharts';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import styles from './Dashboard.module.css';

interface InterviewItem {
  _id: string;
  role: string;
  type: string;
  overallScore: number;
  createdAt: string;
}

const COLORS = ['var(--accent)', 'var(--bg-secondary)'];

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [interviews, setInterviews] = useState<InterviewItem[]>([]);
  const [avgScore, setAvgScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/interview/history', {
          headers: {
            Authorization: `Bearer ${user?.token}`
          }
        });
        setInterviews(response.data);

        if (response.data.length > 0) {
          const total = response.data.reduce((sum: number, item: InterviewItem) => sum + (item.overallScore || 0), 0);
          setAvgScore(Math.round(total / response.data.length));

          const max = Math.max(...response.data.map((i: InterviewItem) => i.overallScore || 0));
          setBestScore(max);
        }
      } catch (err) {
        console.error('Error fetching dashboard stats', err);
      }
    };

    fetchStats();
  }, [user]);

  // Map performance scores for charts dynamically
  const performanceData = interviews.slice(0, 7).reverse().map(item => ({
    name: new Date(item.createdAt).toLocaleDateString('en-US', { weekday: 'short' }),
    score: item.overallScore || 0
  }));

  const pieData = [
    { name: 'Success', value: avgScore || 70 },
    { name: 'Target', value: 100 - (avgScore || 70) }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={styles.dashboard}
    >
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Welcome back, {user?.name}</h1>
          <p className={styles.subtitle}>Here is your interview performance overview.</p>
        </div>
        <Button onClick={() => navigate('/setup')}>New Interview</Button>
      </div>

      <div className={styles.statsGrid}>
        <Card className={styles.statCard}>
          <div className={styles.statHeader}>
            Average Score
            <Target size={16} />
          </div>
          <div className={styles.statValue}>{avgScore}%</div>
          <div className={styles.statFooter}>
            <TrendingUp size={14} className={styles.trendUp} />
            <span className={styles.trendUp}>Stable</span> overall performance
          </div>
        </Card>
        
        <Card className={styles.statCard}>
          <div className={styles.statHeader}>
            Best Score
            <Award size={16} />
          </div>
          <div className={styles.statValue}>{bestScore}%</div>
          <div className={styles.statFooter}>
            <span className={styles.trendUp}>Top Achieved Score</span>
          </div>
        </Card>

        <Card className={styles.statCard}>
          <div className={styles.statHeader}>
            Completed
            <Clock size={16} />
          </div>
          <div className={styles.statValue}>{interviews.length}</div>
          <div className={styles.statFooter}>
            <span>Mock interview sessions run</span>
          </div>
        </Card>
      </div>

      <div className={styles.chartsGrid}>
        <Card className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h2 className={styles.chartTitle}>Performance Trend</h2>
          </div>
          <div className={styles.chartContainer}>
            {performanceData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px', boxShadow: 'var(--shadow-md)' }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="var(--accent)" strokeWidth={2} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>No dynamic progress points mapped yet. Start a session!</div>
            )}
          </div>
        </Card>

        <Card className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h2 className={styles.chartTitle}>Overall Success</h2>
          </div>
          <div className={styles.chartContainer} style={{ position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>{avgScore || 70}%</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Ready</div>
            </div>
          </div>
        </Card>
      </div>

      <Card padding="none" className={styles.tableCard}>
        <div className={styles.tableHeader}>
          <h2 className={styles.tableTitle}>Recent Interviews</h2>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Role</th>
              <th className={styles.th}>Date</th>
              <th className={styles.th}>Score</th>
              <th className={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {interviews.slice(0, 5).map((interview) => (
              <tr key={interview._id} className={styles.tr} onClick={() => navigate('/result', { state: { interviewId: interview._id } })}>
                <td className={styles.td} style={{ fontWeight: 500 }}>{interview.role}</td>
                <td className={styles.td}>{new Date(interview.createdAt).toLocaleDateString()}</td>
                <td className={styles.td}>{interview.overallScore}%</td>
                <td className={styles.td}>
                  <span className={`${styles.badge} ${interview.overallScore >= 80 ? styles.badgeSuccess : styles.badgeWarning}`}>
                    {interview.overallScore >= 80 ? 'Excellent' : 'Needs Work'}
                  </span>
                </td>
              </tr>
            ))}
            {interviews.length === 0 && (
              <tr>
                <td colSpan={4} className={styles.td} style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No interviews recorded yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>
    </motion.div>
  );
};

export default Dashboard;
