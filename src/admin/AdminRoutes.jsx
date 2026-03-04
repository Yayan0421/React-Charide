import React, { useState } from 'react';
import AdminLogin from './AdminLogin';
import AdminSignup from './AdminSignup';
import AdminDashboard from './AdminDashboard';

const AdminRoutes = () => {
  const [page, setPage] = useState('login');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0f5c2e 0%, #0a3d1f 100%)' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 32 }}>
        <button className="btn-primary" onClick={() => setPage('login')}>Login</button>
        <button className="btn-primary" onClick={() => setPage('signup')}>Sign Up</button>
        <button className="btn-primary" onClick={() => setPage('dashboard')}>Dashboard</button>
      </div>
      <div style={{ width: '100%', maxWidth: 500 }}>
        {page === 'login' && <AdminLogin />}
        {page === 'signup' && <AdminSignup />}
        {page === 'dashboard' && <AdminDashboard />}
      </div>
    </div>
  );
};

export default AdminRoutes;
