import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, LayoutDashboard, Mic, Clock, User, LogOut, ArrowRight } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import styles from './SearchModal.module.css';

interface SearchModalProps {
  onClose: () => void;
}

interface CommandItem {
  id: string;
  category: 'Pages' | 'Recent Interviews' | 'Account';
  label: string;
  sublabel?: string;
  icon: React.ComponentType<any>;
  action: () => void;
  shortcut?: string;
}

interface InterviewItem {
  _id: string;
  role: string;
  company: string;
  overallScore: number;
  createdAt: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({ onClose }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<InterviewItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemsListRef = useRef<(HTMLButtonElement | null)[]>([]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Fetch interview history for filtering
  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) return;
      try {
        const response = await axios.get('http://localhost:5000/api/interview/history', {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        });
        setHistory(response.data);
      } catch (err) {
        console.error('Error fetching history for search:', err);
      }
    };
    fetchHistory();
  }, [user]);

  // Navigation helper
  const handleNav = (path: string, state?: any) => {
    navigate(path, state);
    onClose();
  };

  // Define static commands
  const pageCommands: CommandItem[] = [
    { id: 'dash', category: 'Pages', label: 'Dashboard', icon: LayoutDashboard, action: () => handleNav('/dashboard'), shortcut: '↵' },
    { id: 'setup', category: 'Pages', label: 'Start New Mock Interview', icon: Mic, action: () => handleNav('/setup'), shortcut: '↵' },
    { id: 'hist', category: 'Pages', label: 'Interview History', icon: Clock, action: () => handleNav('/history'), shortcut: '↵' },
    { id: 'resume', category: 'Pages', label: 'ATS Resume Analyzer', icon: Clock, action: () => handleNav('/resume'), shortcut: '↵' },
    { id: 'profile', category: 'Pages', label: 'My Profile & Settings', icon: User, action: () => handleNav('/profile'), shortcut: '↵' }
  ];

  const accountCommands: CommandItem[] = [
    { id: 'logout', category: 'Account', label: 'Log Out', icon: LogOut, action: () => { logout(); onClose(); } }
  ];

  // Filter user's interview history
  const filteredInterviews = history.filter(item => {
    const sQuery = query.toLowerCase();
    return (
      item.role.toLowerCase().includes(sQuery) ||
      (item.company && item.company.toLowerCase().includes(sQuery))
    );
  }).slice(0, 5);

  const interviewCommands: CommandItem[] = filteredInterviews.map(item => ({
    id: `interview-${item._id}`,
    category: 'Recent Interviews',
    label: item.role,
    sublabel: `${item.company || 'General'} • Score: ${item.overallScore}% • ${new Date(item.createdAt).toLocaleDateString()}`,
    icon: ArrowRight,
    action: () => handleNav('/result', { state: { interviewId: item._id } })
  }));

  // Combine commands dynamically
  let allCommands: CommandItem[] = [];
  if (query.trim() === '') {
    allCommands = [...pageCommands, ...accountCommands];
  } else {
    const matchedPages = pageCommands.filter(cmd => 
      cmd.label.toLowerCase().includes(query.toLowerCase())
    );
    allCommands = [...matchedPages, ...interviewCommands, ...accountCommands];
  }

  // Keyboard navigation listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => (prev + 1) % allCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => (prev - 1 + allCommands.length) % allCommands.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (allCommands[activeIndex]) {
          allCommands[activeIndex].action();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, allCommands, onClose]);

  // Sync scroll to keep active selection in viewport
  useEffect(() => {
    if (itemsListRef.current[activeIndex]) {
      itemsListRef.current[activeIndex]?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }
  }, [activeIndex]);

  // Group items by category for layout rendering
  const categories: { [key: string]: CommandItem[] } = {};
  allCommands.forEach(cmd => {
    if (!categories[cmd.category]) {
      categories[cmd.category] = [];
    }
    categories[cmd.category].push(cmd);
  });

  let absoluteIndex = 0;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.searchHeader}>
          <Search size={20} className={styles.searchIcon} />
          <input
            ref={inputRef}
            type="text"
            className={styles.input}
            placeholder="Search pages, recent interviews, actions..."
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
          />
          <div className={styles.escapeKey} onClick={onClose}>ESC</div>
        </div>

        <div className={styles.content}>
          {allCommands.length === 0 ? (
            <div className={styles.noResults}>No matches found for "{query}"</div>
          ) : (
            Object.keys(categories).map(catName => (
              <div key={catName} className={styles.section}>
                <div className={styles.sectionTitle}>{catName}</div>
                <div className={styles.list}>
                  {categories[catName].map(cmd => {
                    const idx = absoluteIndex++;
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={cmd.id}
                        ref={el => { itemsListRef.current[idx] = el; }}
                        className={`${styles.item} ${isActive ? styles.activeItem : ''}`}
                        onClick={cmd.action}
                        onMouseEnter={() => setActiveIndex(idx)}
                      >
                        <div className={styles.itemLeft}>
                          <div className={styles.itemIcon}>
                            <cmd.icon size={18} />
                          </div>
                          <span className={styles.itemLabel}>{cmd.label}</span>
                          {cmd.sublabel && <span className={styles.itemSublabel}>{cmd.sublabel}</span>}
                        </div>
                        {cmd.shortcut && <span className={styles.itemShortcut}>{cmd.shortcut}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <div className={styles.footer}>
          <span className={styles.hint}>
            <span className={styles.hintKey}>↑↓</span> Navigate
          </span>
          <span className={styles.hint}>
            <span className={styles.hintKey}>↵</span> Select
          </span>
          <span className={styles.hint}>
            <span className={styles.hintKey}>ESC</span> Close
          </span>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
