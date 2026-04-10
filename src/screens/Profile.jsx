import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LogOut, User as UserIcon, Moon, Sun, Shield } from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <div style={{ 
          width: '80px', height: '80px', borderRadius: '50%', 
          backgroundColor: 'var(--primary)', color: 'white', 
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 1rem', fontSize: '2rem', fontWeight: 700 
        }}>
          {user?.name?.charAt(0)}
        </div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{user?.name}</h1>
        <p style={{ color: 'var(--text-muted)' }}>{user?.email}</p>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.25rem 0.75rem', backgroundColor: 'var(--surface-alt)', borderRadius: '1rem', marginTop: '0.5rem', fontSize: '0.875rem' }}>
          <Shield size={16} color="var(--secondary)" /> Vendor Account
        </div>
      </div>

      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
            <span style={{ fontWeight: 500 }}>Dark Theme</span>
          </div>
          <button 
            onClick={toggleTheme}
            style={{
              width: '44px', height: '24px', borderRadius: '12px',
              backgroundColor: isDarkMode ? 'var(--primary)' : 'var(--surface-alt)',
              border: isDarkMode ? 'none' : '1px solid var(--border-color)',
              position: 'relative', cursor: 'pointer', transition: 'var(--transition)'
            }}
          >
            <div style={{
              width: '18px', height: '18px', borderRadius: '50%', backgroundColor: 'white',
              position: 'absolute', top: '50%', transform: `translateY(-50%) ${isDarkMode ? 'translateX(22px)' : 'translateX(2px)'}`,
              transition: 'var(--transition)', boxShadow: '0 1px 2px rgba(0,0,0,0.2)'
            }}></div>
          </button>
        </div>

        <button 
          onClick={logout}
          style={{ 
            display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 0', 
            background: 'none', border: 'none', color: '#EF4444', 
            cursor: 'pointer', fontWeight: 500, fontSize: '1rem', width: '100%', textAlign: 'left' 
          }}
        >
          <LogOut size={20} />
          Sign Out
        </button>

      </div>

    </div>
  );
};

export default Profile;
