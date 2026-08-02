import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Mic, Clock, User, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';
import styles from './Sidebar.module.css';
import { useAuth } from '../../context/AuthContext';

export const Sidebar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Mic, label: 'Interviews', path: '/setup' },
    { icon: Clock, label: 'History', path: '/history' },
    { icon: User, label: 'Profile', path: '/profile' },
    { icon: Clock, label: 'ATS Resume', path: '/resume' },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <div className={styles.logoMark} />
        <span className={styles.logoText}>Aura</span>
      </div>
      
      <nav className={styles.nav}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => clsx(styles.navItem, isActive && styles.active)}
          >
            <item.icon className={styles.icon} size={20} />
            <span className={styles.label}>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.bottomNav}>
        <button className={styles.navItem} onClick={() => navigate('/profile')}>
          <Settings className={styles.icon} size={20} />
          <span className={styles.label}>Settings</span>
        </button>
        <button className={styles.navItem} onClick={logout} style={{ marginTop: '4px' }}>
          <LogOut className={styles.icon} size={20} />
          <span className={styles.label}>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

