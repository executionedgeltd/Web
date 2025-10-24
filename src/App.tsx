/**
 * Main application component with routing and theme provider
 */
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import { ThemeProvider } from './contexts/ThemeContext';
import { HeaderWithLogo } from './components/Layout/HeaderWithLogo';
import Home from './pages/Home';
import WorkHub from './pages/WorkHub';
import Manage360 from './pages/Manage360';
import TechCore from './pages/TechCore';
import Login from './pages/Login';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
          <HeaderWithLogo />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/workhub" element={<WorkHub />} />
              <Route path="/manage360" element={<Manage360 />} />
              <Route path="/techcore" element={<TechCore />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;