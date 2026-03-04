import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminSignupPage from './pages/AdminSignupPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import FrontPage from './driver/FrontPage';
import DriverSignup from './driver/DriverSignup';

const Router = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/admin/login" />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin/signup" element={<AdminSignupPage />} />
      <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
      <Route path="/driver" element={<FrontPage />} />
      <Route path="/driver/signup" element={<DriverSignup />} />
    </Routes>
  </BrowserRouter>
);

export default Router;
