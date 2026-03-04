import React, { useState } from 'react';
import AdminLogin from './AdminLogin';
import AdminSignup from './AdminSignup';

const AdminAuthLayout = () => {
  const [page, setPage] = useState('login');

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 32 }}>
        <button className="btn-primary" onClick={() => setPage('login')}>Login</button>
        <button className="btn-primary" onClick={() => setPage('signup')}>Sign Up</button>
      </div>
      <div style={{ marginTop: 24 }}>
        {page === 'login' && <AdminLogin />}
        {page === 'signup' && <AdminSignup />}
      </div>
    </div>
  );
};

export default AdminAuthLayout;
