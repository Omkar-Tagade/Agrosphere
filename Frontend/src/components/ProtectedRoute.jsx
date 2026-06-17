import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function ProtectedRoute({ children, setCurrentPage }) {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user && setCurrentPage) {
      setCurrentPage('login');
    }
  }, [user, loading, setCurrentPage]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #2ecc71',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
          <div style={{ fontSize: '1.1rem', color: '#27ae60', fontWeight: '500', fontFamily: 'inherit' }}>🌱 Loading...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    if (!setCurrentPage) {
      return <Navigate to="/login" replace />;
    }
    return null;
  }

  return children;
}