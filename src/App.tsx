import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import LandingPage from './components/LandingPage';
import ShopPage from './components/ShopPage';

function App() {
  // 환경변수로 랜딩페이지만 빌드할지 결정
  const isLandingOnly = process.env.REACT_APP_LANDING_ONLY === 'true';

  if (isLandingOnly) {
    return (
      <div className="app">
        <LandingPage />
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
