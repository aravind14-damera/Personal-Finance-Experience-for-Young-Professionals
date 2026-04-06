import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import CursorGlow from './components/CursorGlow';

// Pages
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import FlowPage from './pages/FlowPage';
import GoalsPage from './pages/GoalsPage';
import CoachPage from './pages/CoachPage';
import AnalyticsPage from './pages/AnalyticsPage';
import { Sparkles, Smile, Meh, Frown, X } from 'lucide-react';

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.6, ease: "easeInOut" }}
  >
    {children}
  </motion.div>
);

const WeeklyReflection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);

  // Trigger popup after a delay
  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleSelection = () => {
    setStep(1);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-zorvyn-950/80 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="zorvyn-card w-full max-w-lg p-10 relative z-10 bg-zorvyn-900 border-zorvyn-blue/20 shadow-2xl"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors">
              <X size={24} />
            </button>

            {step === 0 ? (
              <div className="text-center space-y-8">
                <div className="w-16 h-16 rounded-3xl bg-zorvyn-glow flex items-center justify-center shadow-zorvyn-blue mx-auto mb-4 animate-float-slow">
                  <Sparkles className="text-white" size={32} />
                </div>
                <h3 className="text-3xl font-black italic tracking-tight">Weekly Reflection</h3>
                <p className="text-slate-400 font-medium">How do you feel about your spending this week?</p>
                
                <div className="flex items-center justify-center gap-6 pt-4">
                  <button onClick={handleSelection} className="group flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-zorvyn-green/20 group-hover:text-zorvyn-green transition-all shadow-inner text-slate-400">
                      <Smile size={32} />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 group-hover:text-white transition-colors">Good</span>
                  </button>
                  <button onClick={handleSelection} className="group flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-zorvyn-blue/20 group-hover:text-zorvyn-blue transition-all shadow-inner text-slate-400">
                      <Meh size={32} />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 group-hover:text-white transition-colors">Neutral</span>
                  </button>
                  <button onClick={handleSelection} className="group flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-zorvyn-orange/20 group-hover:text-zorvyn-orange transition-all shadow-inner text-slate-400">
                      <Frown size={32} />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 group-hover:text-white transition-colors">Bad</span>
                  </button>
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-center space-y-6"
              >
                <div className="px-4 py-2 bg-zorvyn-cyan/10 rounded-full inline-flex items-center gap-2 mb-4">
                   <div className="w-2 h-2 rounded-full bg-zorvyn-cyan animate-pulse" />
                   <span className="text-[10px] uppercase font-black text-zorvyn-cyan tracking-widest">Insight Activated</span>
                </div>
                <h3 className="text-2xl font-bold leading-relaxed text-slate-200">
                  "You overspent on weekends. Redirecting 15% of weekend expenses to savings would hit your <span className="text-white italic">Emergency Fund</span> 1 month sooner."
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="mt-8 px-10 py-4 bg-white text-zorvyn-950 font-black rounded-xl w-full uppercase tracking-widest hover:scale-105 transition-transform"
                >
                  Got It
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-zorvyn-950 text-white selection:bg-zorvyn-blue/30 selection:text-white overflow-x-hidden relative">
      <CursorGlow />
      {location.pathname !== '/' && <WeeklyReflection />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><LandingPage /></PageWrapper>} />
          <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
          <Route path="/flow" element={<PageWrapper><FlowPage /></PageWrapper>} />
          <Route path="/analytics" element={<PageWrapper><AnalyticsPage /></PageWrapper>} />
          <Route path="/goals" element={<PageWrapper><GoalsPage /></PageWrapper>} />
          <Route path="/coach" element={<PageWrapper><CoachPage /></PageWrapper>} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
