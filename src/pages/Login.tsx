import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import styles from './Auth.module.css';

export const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const onSubmit = async (data: any) => {
    try {
      await login(data.email, data.password);
      navigate('/dashboard');
    } catch (err) {
      alert('Invalid login credentials');
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setResetSent(true);
    setTimeout(() => {
      setIsForgotModalOpen(false);
      setResetSent(false);
      setForgotEmail('');
    }, 3000);
  };

  return (
    <div className={styles.authContainer}>
      <Card className={styles.authCard} padding="lg">
        <h1 className={styles.authTitle}>Welcome Back</h1>
        <p className={styles.authSubtitle}>Sign in to resume your preparation.</p>
        
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <Input 
            label="Email Address" 
            type="email"
            {...register('email', { required: 'Email is required' })}
            error={errors.email?.message as string}
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <Input 
              label="Password" 
              type="password"
              {...register('password', { required: 'Password is required' })}
              error={errors.password?.message as string}
            />
            <div className={styles.forgotPasswordContainer}>
              <button 
                type="button" 
                className={styles.forgotLink} 
                onClick={() => setIsForgotModalOpen(true)}
              >
                Forgot Password?
              </button>
            </div>
          </div>
          <Button type="submit" fullWidth size="lg">Sign In</Button>
        </form>
        
        <p className={styles.footerText}>
          Don't have an account? <Link to="/register" className={styles.link}>Sign Up</Link>
        </p>
      </Card>

      {isForgotModalOpen && (
        <div className={styles.forgotOverlay} onClick={() => setIsForgotModalOpen(false)}>
          <Card className={styles.forgotCard} onClick={e => e.stopPropagation()} padding="lg">
            <h2 className={styles.forgotTitle}>Reset Password</h2>
            {!resetSent ? (
              <form onSubmit={handleForgotSubmit} className={styles.forgotForm}>
                <p className={styles.forgotText}>Enter your email address and we'll send you a link to reset your password.</p>
                <Input 
                  label="Email Address" 
                  type="email" 
                  value={forgotEmail}
                  onChange={e => setForgotEmail(e.target.value)}
                  required
                />
                <div className={styles.forgotActions}>
                  <Button type="button" variant="secondary" onClick={() => setIsForgotModalOpen(false)}>Cancel</Button>
                  <Button type="submit">Send Link</Button>
                </div>
              </form>
            ) : (
              <div className={styles.forgotSuccess}>
                <div className={styles.successIcon}>✓</div>
                <p className={styles.forgotSuccessText}>Password reset instructions have been sent to <strong>{forgotEmail}</strong>.</p>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};

export default Login;
