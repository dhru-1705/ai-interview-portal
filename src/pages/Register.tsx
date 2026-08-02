import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import styles from './Auth.module.css';

export const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { register: signUp } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    try {
      await signUp(data.name, data.email, data.password);
      navigate('/dashboard');
    } catch (err) {
      alert('Registration failed');
    }
  };

  return (
    <div className={styles.authContainer}>
      <Card className={styles.authCard} padding="lg">
        <h1 className={styles.authTitle}>Get Started</h1>
        <p className={styles.authSubtitle}>Create your account for personalized mock runs.</p>
        
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <Input 
            label="Full Name" 
            {...register('name', { required: 'Name is required' })}
            error={errors.name?.message as string}
          />
          <Input 
            label="Email Address" 
            type="email"
            {...register('email', { required: 'Email is required' })}
            error={errors.email?.message as string}
          />
          <Input 
            label="Password" 
            type="password"
            {...register('password', { 
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters long'
              }
            })}
            error={errors.password?.message as string}
          />
          <Button type="submit" fullWidth size="lg">Sign Up</Button>
        </form>
        
        <p className={styles.footerText}>
          Already have an account? <Link to="/login" className={styles.link}>Sign In</Link>
        </p>
      </Card>
    </div>
  );
};

export default Register;
