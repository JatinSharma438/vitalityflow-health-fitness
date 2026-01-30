
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Tracker from './pages/Tracker';
import BMICalculator from './pages/BMICalculator';
import About from './pages/About';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import { storageService } from './services/storage';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const storedUser = await storageService.getCurrentUser();
      setUser(storedUser);
      setLoading(false);
    };
    init();
  }, []);

  const handleLogout = async () => {
    await storageService.logout();
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-orange-100">
        <Navbar user={user} onLogout={handleLogout} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Auth onLogin={setUser} />} />
            
            <Route 
              path="/dashboard" 
              element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/tracker" 
              element={user ? <Tracker user={user} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/bmi" 
              element={user ? <BMICalculator user={user} /> : <Navigate to="/login" />} 
            />
            
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <footer className="glass border-t border-slate-100 py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex justify-center gap-2 mb-6">
              <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center text-white text-[10px] font-bold">V</div>
              <span className="font-bold text-slate-800">VitalityFlow</span>
            </div>
            <p className="text-slate-500 text-sm mb-8">© 2024 VitalityFlow Health. Premium Wellness for Everyone.</p>
            <div className="flex justify-center gap-8">
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors">Privacy</a>
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors">Terms</a>
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors">Status</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
