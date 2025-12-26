
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Splash from './components/Splash';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Chat from './components/Chat';
import ServiceCatalog from './components/ServiceCatalog';
import DocumentVault from './components/DocumentVault';
import AccountingDashboard from './components/accounting/AccountingDashboard';
import { User } from './types';

const App: React.FC = () => {
  const [isSplashing, setIsSplashing] = useState(true);
  // Pre-authenticating for testing purposes to "show inside" immediately
  const [user, setUser] = useState<User | null>({ 
    email: 'founder@radconsultancy.ae', 
    displayName: 'Rad Founder' 
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSplashing(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isSplashing) {
    return <Splash />;
  }

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={user ? <Navigate to="/" /> : <Login onLogin={(u) => setUser(u)} />} 
        />
        <Route 
          path="/" 
          element={user ? <Dashboard user={user} onLogout={() => setUser(null)} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/chat" 
          element={user ? <Chat /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/services" 
          element={user ? <ServiceCatalog /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/documents" 
          element={user ? <DocumentVault /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/accounting" 
          element={user ? <AccountingDashboard /> : <Navigate to="/login" />} 
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
