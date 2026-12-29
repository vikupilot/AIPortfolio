import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import Portfolio from './components/Portfolio';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<Portfolio />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
