import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/admin-dashboard.css';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    setError('');
    // TODO: Add real authentication logic
    alert('Logged in as admin!');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0f5c2e 0%, #0a3d1f 100%)',
    }}>
      <div style={{
        maxWidth: 420,
        width: '420px',
        background: 'rgba(20, 83, 45, 0.97)',
        borderRadius: 18,
        boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
        padding: '40px 32px',
        margin: '0 16px',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
      }}>
        <h2 style={{ color: 'var(--accent)', fontWeight: 800, fontSize: 28, marginBottom: 8, letterSpacing: 1 }}>Admin Login</h2>
        <p style={{ color: 'var(--text)', fontSize: 15, marginBottom: 24, textAlign: 'center', opacity: 0.8 }}>
          Sign in to manage drivers and users.
        </p>
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <div style={{ marginBottom: 18 }}>
            <label style={{ color: 'var(--accent)', fontWeight: 600, fontSize: 15, marginBottom: 6, display: 'block' }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@email.com"
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: 8,
                border: '1px solid rgba(251,191,36,0.25)',
                background: 'rgba(251,191,36,0.08)',
                color: 'var(--text)',
                fontSize: 15,
                marginBottom: 2,
                outline: 'none',
                transition: 'border 0.2s',
              }}
            />
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ color: 'var(--accent)', fontWeight: 600, fontSize: 15, marginBottom: 6, display: 'block' }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Password"
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: 8,
                border: '1px solid rgba(251,191,36,0.25)',
                background: 'rgba(251,191,36,0.08)',
                color: 'var(--text)',
                fontSize: 15,
                marginBottom: 2,
                outline: 'none',
                transition: 'border 0.2s',
              }}
            />
          </div>
          {error && <div style={{ color: 'var(--danger)', marginBottom: 12, textAlign: 'center', fontWeight: 600 }}>{error}</div>}
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px 0',
              fontSize: 16,
              fontWeight: 700,
              borderRadius: 8,
              marginTop: 8,
              background: 'var(--accent)',
              color: '#232e47',
              border: 'none',
              boxShadow: '0 2px 8px rgba(251,191,36,0.12)',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
          >
            Sign In
          </button>
        </form>
        <div style={{ width: '100%', marginTop: 18 }}>
          <Link to="/admin/signup" style={{
            display: 'block',
            textAlign: 'center',
            fontWeight: 700,
            color: 'var(--accent)',
            background: 'rgba(251,191,36,0.08)',
            borderRadius: 8,
            padding: '12px 0',
            textDecoration: 'none',
            marginBottom: 8,
            border: '1px solid rgba(251,191,36,0.25)',
            transition: 'background 0.2s',
          }}>
            Create an account
          </Link>
          <p style={{ color: 'var(--text)', fontSize: 13, textAlign: 'center', marginTop: 4, opacity: 0.7 }}>
            Forgot your password? Use Supabase reset in the dashboard.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
