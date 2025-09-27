import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppShell from './components/AppShell';
import HomePage from './pages/HomePage';
import DrawsPage from './pages/DrawsPage';
import InsurancePage from './pages/InsurancePage';
import StakingPage from './pages/StakingPage';
import CreateDrawPage from './pages/CreateDrawPage';
import { DrawProvider } from './contexts/DrawContext';
import { InsuranceProvider } from './contexts/InsuranceContext';

function App() {
  return (
    <Router>
      <DrawProvider>
        <InsuranceProvider>
          <AppShell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/draws" element={<DrawsPage />} />
              <Route path="/create-draw" element={<CreateDrawPage />} />
              <Route path="/insurance" element={<InsurancePage />} />
              <Route path="/staking" element={<StakingPage />} />
            </Routes>
          </AppShell>
        </InsuranceProvider>
      </DrawProvider>
    </Router>
  );
}

export default App;