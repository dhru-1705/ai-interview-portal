import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import styles from './MainLayout.module.css';

interface MainLayoutProps {
  toggleTheme: () => void;
  theme: 'light' | 'dark';
}

const MainLayout: React.FC<MainLayoutProps> = ({ toggleTheme, theme }) => {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.mainContent}>
        <TopNav toggleTheme={toggleTheme} theme={theme} />
        <main className={styles.pageContent}>
          <div className={styles.pageContainer}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
