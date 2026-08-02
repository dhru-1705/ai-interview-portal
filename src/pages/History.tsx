import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MoreHorizontal, Eye } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import styles from './History.module.css';

interface HistoryItem {
  _id: string;
  role: string;
  type: string;
  overallScore: number;
  createdAt: string;
}

const History = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [historyData, setHistoryData] = useState<HistoryItem[]>([]);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/interview/history', {
          headers: {
            Authorization: `Bearer ${user?.token}`
          }
        });
        setHistoryData(response.data);
      } catch (err) {
        console.error('Error fetching history data', err);
      }
    };

    fetchHistory();
  }, [user]);

  useEffect(() => {
    const handleOutsideClick = () => {
      setOpenDropdownId(null);
    };
    window.addEventListener('click', handleOutsideClick);
    return () => window.removeEventListener('click', handleOutsideClick);
  }, []);

  const toggleDropdown = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenDropdownId(prev => (prev === id ? null : id));
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this mock interview session?')) return;
    
    try {
      await axios.delete(`http://localhost:5000/api/interview/${id}`, {
        headers: {
          Authorization: `Bearer ${user?.token}`
        }
      });
      setHistoryData(prev => prev.filter(item => item._id !== id));
      setOpenDropdownId(null);
    } catch (err) {
      console.error('Error deleting interview:', err);
      alert('Failed to delete interview session');
    }
  };

  const handleRetake = (item: HistoryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    navigate('/setup', { 
      state: { 
        prefilledRole: item.role, 
        prefilledType: item.type
      } 
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={styles.historyContainer}
    >
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Interview History</h1>
          <p className={styles.subtitle}>Review your past interviews and track your progress.</p>
        </div>
        <Button onClick={() => navigate('/setup')}>New Interview</Button>
      </div>

      <div className={styles.controls}>
        <div className={styles.searchWrapper}>
          <Search size={18} className={styles.searchIcon} />
          <input type="text" placeholder="Search roles or types..." className={styles.searchInput} />
        </div>
        <button className={styles.filterBtn}>
          <Filter size={18} />
          Filters
        </button>
      </div>

      <Card padding="none" className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Role</th>
              <th className={styles.th}>Type</th>
              <th className={styles.th}>Date</th>
              <th className={styles.th}>Score</th>
              <th className={styles.th}>Status</th>
              <th className={styles.th} style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {historyData.map((item) => (
              <tr key={item._id} className={styles.tr}>
                <td className={`${styles.td} ${styles.roleCol}`}>{item.role}</td>
                <td className={`${styles.td} ${styles.typeCol}`}>{item.type}</td>
                <td className={styles.td}>{new Date(item.createdAt).toLocaleDateString()}</td>
                <td className={styles.td} style={{ fontWeight: 600 }}>{item.overallScore}%</td>
                <td className={styles.td}>
                  <span className={`${styles.badge} ${item.overallScore >= 80 ? styles.badgeSuccess : styles.badgeWarning}`}>
                    {item.overallScore >= 80 ? 'Excellent' : 'Needs Work'}
                  </span>
                </td>
                <td className={styles.actionsCell}>
                  <button className={styles.actionBtn} style={{ marginRight: '8px' }} onClick={() => navigate('/result', { state: { interviewId: item._id } })}>
                    <Eye size={18} />
                  </button>
                  <button className={styles.actionBtn} onClick={(e) => toggleDropdown(item._id, e)}>
                    <MoreHorizontal size={18} />
                  </button>

                  {openDropdownId === item._id && (
                    <div className={styles.dropdown} onClick={e => e.stopPropagation()}>
                      <button className={styles.dropdownItem} onClick={(e) => handleRetake(item, e)}>
                        Retake Interview
                      </button>
                      <button className={`${styles.dropdownItem} ${styles.deleteItem}`} onClick={(e) => handleDelete(item._id, e)}>
                        Delete Session
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {historyData.length === 0 && (
              <tr>
                <td colSpan={6} className={styles.td} style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No interviews recorded yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>
    </motion.div>
  );
};

export default History;
