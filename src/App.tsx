import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import InterviewSetup from './pages/InterviewSetup';
import InterviewPage from './pages/InterviewPage';
import ResultPage from './pages/ResultPage';
import Profile from './pages/Profile';
import History from './pages/History';
import Login from './pages/Login';
import Register from './pages/Register';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import MainLayout from './components/layout/MainLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage toggleTheme={toggleTheme} theme={theme} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout toggleTheme={toggleTheme} theme={theme} />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/setup" element={<InterviewSetup />} />
              <Route path="/interview" element={<InterviewPage />} />
              <Route path="/result" element={<ResultPage />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/history" element={<History />} />
              <Route path="/resume" element={<ResumeAnalyzer />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
