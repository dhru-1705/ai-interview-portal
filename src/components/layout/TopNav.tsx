import React, { useState, useEffect } from 'react';
import { Search, Moon, Sun, Bell } from 'lucide-react';
import styles from './TopNav.module.css';
import { useAuth } from '../../context/AuthContext';
import { SearchModal } from './SearchModal';

interface TopNavProps {
  toggleTheme: () => void;
  theme: 'light' | 'dark';
}

export const TopNav: React.FC<TopNavProps> = ({ toggleTheme, theme }) => {
  const { user } = useAuth();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const avatarUrl = user?.photoUrl || (user?.email
    ? `https://i.pravatar.cc/150?u=${encodeURIComponent(user.email)}`
    : `https://i.pravatar.cc/150?u=default`);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.searchContainer} onClick={() => setIsSearchOpen(true)}>
        <div className={styles.searchBar} style={{ cursor: 'pointer' }}>
          <Search size={16} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search... (Ctrl + K)" 
            className={styles.searchInput} 
            readOnly 
            style={{ cursor: 'pointer' }}
          />
          <div className={styles.commandKey}>⌘K</div>
        </div>
      </div>
      
      <div className={styles.actions}>
        <button className={styles.iconButton}>
          <Bell size={18} />
        </button>
        <button className={styles.iconButton} onClick={toggleTheme}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className={styles.avatar}>
          <img src={avatarUrl} alt={user?.name || "User avatar"} />
        </div>
      </div>

      {isSearchOpen && <SearchModal onClose={() => setIsSearchOpen(false)} />}
    </header>
  );
};

export default TopNav;


