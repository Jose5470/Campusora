/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { DocumentRequests } from './pages/DocumentRequests';
import { ReportingSystem } from './pages/ReportingSystem';
import { Announcements } from './pages/Announcements';
import { AdminPanel } from './pages/AdminPanel';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/requests" element={<DocumentRequests />} />
          <Route path="/reports" element={<ReportingSystem />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Route>
      </Routes>
    </Router>
  );
}
