import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';

import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import AuditScanner from './pages/AuditScanner';
import HistoryPage from './pages/History';
import GuardianMonitoring from './pages/GuardianMonitoring';
import CompliancePage from './pages/Compliance';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/Profile';
import Workspace from './pages/Workspace';
import Reports from './pages/Reports';

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/audit" element={<AuditScanner />} />
          <Route path="/guardian" element={<GuardianMonitoring />} />
          <Route path="/compliance" element={<CompliancePage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/workspace" element={<Workspace />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </AppLayout>
    </HashRouter>
  );
};

export default App;