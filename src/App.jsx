import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/layout/Navbar.jsx';
import { FullPageLoader } from './components/ui/index.jsx';

import LandingPage from './pages/LandingPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import PropertiesPage from './pages/PropertiesPage.jsx';
import PropertyDetailPage from './pages/PropertyDetailPage.jsx';
import AddPropertyPage from './pages/AddPropertyPage.jsx';
import TransferPage from './pages/TransferPage.jsx';
import DocumentsPage from './pages/DocumentsPage.jsx';
import VerifyPage from './pages/VerifyPage.jsx';
import FraudAlertsPage from './pages/FraudAlertsPage.jsx';
import NotificationsPage from './pages/NotificationsPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';

// ──── Protected Route ────
function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user, loading } = useAuth();
  if (loading) return <FullPageLoader />;
  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  if (roles && !roles.includes(user?.role)) return <Navigate to="/dashboard" replace />;
  return children;
}

// ──── App Layout ────
function AppLayout() {
  const { loading } = useAuth();
  if (loading) return <FullPageLoader />;

  return (
    <>
      <Navbar />
      <Routes>
        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/verify" element={<VerifyPage />} />

        {/* Protected — all roles */}
        <Route path="/dashboard" element={
          <ProtectedRoute><DashboardPage /></ProtectedRoute>
        } />
        <Route path="/properties" element={
          <ProtectedRoute><PropertiesPage /></ProtectedRoute>
        } />
        <Route path="/properties/add" element={
          <ProtectedRoute><AddPropertyPage /></ProtectedRoute>
        } />
        <Route path="/properties/:id" element={
          <ProtectedRoute><PropertyDetailPage /></ProtectedRoute>
        } />
        <Route path="/transfer" element={
          <ProtectedRoute><TransferPage /></ProtectedRoute>
        } />
        <Route path="/documents" element={
          <ProtectedRoute><DocumentsPage /></ProtectedRoute>
        } />
        <Route path="/notifications" element={
          <ProtectedRoute><NotificationsPage /></ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute><ProfilePage /></ProtectedRoute>
        } />

        {/* Admin + Registrar only */}
        <Route path="/fraud-alerts" element={
          <ProtectedRoute roles={['admin', 'registrar']}><FraudAlertsPage /></ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#11122A',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '0.75rem',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#00D68F', secondary: '#11122A' },
            },
            error: {
              iconTheme: { primary: '#FF4B6E', secondary: '#11122A' },
            },
          }}
        />
        <AppLayout />
      </AuthProvider>
    </BrowserRouter>
  );
}
