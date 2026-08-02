import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, Trophy, Star, Zap } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import styles from './Profile.module.css';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [experience, setExperience] = useState<number>(0);
  const [preferredRole, setPreferredRole] = useState<string>('');
  const [loadingProfile, setLoadingProfile] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const avatarUrl = user?.photoUrl || (user?.email
    ? `https://i.pravatar.cc/150?u=${encodeURIComponent(user.email)}`
    : `https://i.pravatar.cc/150?u=default`);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      try {
        const response = await axios.get('http://localhost:5000/api/auth/profile', {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        });
        setExperience(response.data.experience || 0);
        setPreferredRole(response.data.preferredRole || '');
      } catch (err) {
        console.error('Error fetching profile data:', err);
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchProfile();
  }, [user]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      setSaving(true);
      try {
        await axios.put(
          'http://localhost:5000/api/auth/profile',
          {
            photoUrl: base64String
          },
          {
            headers: {
              Authorization: `Bearer ${user?.token}`
            }
          }
        );
        updateUser({ photoUrl: base64String });
      } catch (err) {
        console.error('Error uploading photo:', err);
        alert('Failed to upload profile picture');
      } finally {
        setSaving(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveChanges = async () => {
    if (!user) return;
    setSaving(true);
    setSaveSuccess(false);
    try {
      await axios.put(
        'http://localhost:5000/api/auth/profile',
        {
          experience,
          preferredRole,
        },
        {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        }
      );
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving profile changes:', err);
      alert('Failed to save profile changes');
    } finally {
      setSaving(false);
    }
  };


  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={styles.profileContainer}
    >
      <Card className={styles.headerCard}>
        <div className={styles.avatarWrapper}>
          <img src={avatarUrl} alt={user?.name || "User avatar"} className={styles.avatar} />
          <button className={styles.editAvatarBtn} onClick={() => fileInputRef.current?.click()}>
            <Camera size={16} />
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            accept="image/*" 
            style={{ display: 'none' }} 
            onChange={handlePhotoChange} 
          />
        </div>
        <div className={styles.userInfo}>
          <h1 className={styles.userName}>{user?.name || 'User'}</h1>
          <p className={styles.userTitle}>{preferredRole || 'Frontend Engineer'}</p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Member since 2023</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>•</span>
            <span style={{ color: 'var(--accent)', fontSize: '0.875rem', fontWeight: 500 }}>Pro Plan</span>
          </div>
        </div>
      </Card>

      <Card>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '24px' }}>Achievements</h2>
        <div className={styles.achievementsGrid}>
          <div className={styles.achievement}>
            <div className={styles.achievementIcon}><Trophy size={24} /></div>
            <div className={styles.achievementInfo}>
              <span className={styles.achievementTitle}>Top 5%</span>
              <span className={styles.achievementDesc}>System Design</span>
            </div>
          </div>
          <div className={styles.achievement}>
            <div className={styles.achievementIcon}><Star size={24} /></div>
            <div className={styles.achievementInfo}>
              <span className={styles.achievementTitle}>Perfect Score</span>
              <span className={styles.achievementDesc}>Behavioral</span>
            </div>
          </div>
          <div className={styles.achievement}>
            <div className={styles.achievementIcon}><Zap size={24} /></div>
            <div className={styles.achievementInfo}>
              <span className={styles.achievementTitle}>10 Day Streak</span>
              <span className={styles.achievementDesc}>Consistency</span>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '24px' }}>Personal Information</h2>
        {loadingProfile ? (
          <div style={{ color: 'var(--text-secondary)' }}>Loading profile details...</div>
        ) : (
          <>
            <div className={styles.formGrid}>
              <Input label="Full Name" value={user?.name || ''} disabled style={{ opacity: 0.7 }} />
              <Input label="Email Address" value={user?.email || ''} disabled style={{ opacity: 0.7 }} />
              <Input 
                label="Current Role" 
                value={preferredRole} 
                onChange={(e) => setPreferredRole(e.target.value)} 
              />
              <Input 
                label="Years of Experience" 
                value={experience} 
                type="number" 
                onChange={(e) => setExperience(Number(e.target.value))} 
              />
            </div>
            {saveSuccess && (
              <div style={{ color: 'var(--accent)', marginTop: '16px', fontSize: '0.875rem', fontWeight: 500 }}>
                ✓ Profile saved successfully!
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
              <Button onClick={handleSaveChanges} disabled={saving}>
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </>
        )}
      </Card>
    </motion.div>
  );
};

export default Profile;
