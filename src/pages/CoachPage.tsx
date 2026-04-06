import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { Brain, Coffee, TrendingDown, Target, HelpCircle, Zap } from 'lucide-react';

const CoachPage = () => {
  const [messages, setMessages] = useState<{ id: number; text: React.ReactNode; icon: React.ReactNode; delay: number }[]>([]);

  const initialInsights = [
    { id: 1, text: "System initialized. Synthesizing your financial velocity. 🌌", icon: <HelpCircle className="text-zorvyn-purple" size={24} />, delay: 0.5 },
    { id: 2, text: <span>Anomaly detected: Weekend spend pattern diverges from <strong className="text-white italic underline decoration-zorvyn-blue decoration-2 underline-offset-4">Goa Trip</strong> manifest. 🌭</span>, icon: <TrendingDown className="text-zorvyn-orange" size={24} />, delay: 2.5 },
    { id: 3, text: "Recommendation: Redirecting ₹1,500 from dining to savings per week corrects your trajectory completely. ⚡️", icon: <Coffee className="text-zorvyn-cyan" size={24} />, delay: 4.5 },
    { id: 4, text: "Current Status: 60% Resonance achieved. Maintain current flow to hit goal. 🌴", icon: <Target className="text-zorvyn-green" size={24} />, delay: 6.5 },
  ];

  useEffect(() => {
    const timeouts = initialInsights.map((insight) => {
       return setTimeout(() => {
          setMessages(prev => [...prev, insight]);
       }, insight.delay * 1000);
    });

    return () => timeouts.forEach(t => clearTimeout(t));
  }, []);

  return (
    <div className="min-h-screen bg-zorvyn-950 pt-36 pb-32 px-6 md:px-12 overflow-hidden mesh-bg noise-overlay">
      <Navbar />

      <div className="max-w-[1400px] mx-auto space-y-16 w-full relative z-10">
        <div className="text-center mb-16 relative">
           <div className="w-28 h-28 rounded-[2rem] bg-zorvyn-glow flex items-center justify-center text-white mx-auto mb-8 shadow-zorvyn-blue animate-float-slow">
             <Brain size={56} />
           </div>
           <h1 className="text-5xl md:text-6xl font-black mb-4 uppercase tracking-tighter italic">NEURAL <span className="zorvyn-gradient-text">INSIGHTS</span></h1>
           <p className="text-slate-400 font-medium text-lg max-w-xl mx-auto">Direct synchronization with your financial behavior network.</p>
        </div>

        <div className="max-w-[900px] mx-auto space-y-8 flex flex-col items-start w-full">
           {messages.map((msg) => (
             <motion.div
               key={msg.id}
               initial={{ opacity: 0, x: -30, y: 15 }}
               animate={{ opacity: 1, x: 0, y: 0 }}
               className="zorvyn-card-glow border-zorvyn-blue/5 rounded-3xl p-10 md:p-12 relative w-[95%] group"
             >
                <div className="flex items-start md:items-center gap-8">
                   <div className="w-16 h-16 rounded-[1.5rem] bg-white/5 flex items-center justify-center shrink-0 shadow-inner group-hover:bg-zorvyn-primary transition-all duration-500 text-slate-400 group-hover:text-white">
                      {msg.icon}
                   </div>
                   <p className="text-2xl font-bold leading-relaxed text-slate-300 group-hover:text-white transition-colors duration-500">
                      {msg.text}
                   </p>
                </div>
             </motion.div>
           ))}

           {messages.length < initialInsights.length && (
              <div className="flex items-center gap-4 px-8 py-5 rounded-full bg-white/5 border border-white/10 italic tracking-widest uppercase font-black text-slate-500 animate-pulse mt-4">
                   <div className="flex gap-2">
                     <div className="w-2.5 h-2.5 rounded-full bg-zorvyn-blue" />
                     <div className="w-2.5 h-2.5 rounded-full bg-zorvyn-purple" />
                     <div className="w-2.5 h-2.5 rounded-full bg-zorvyn-cyan" />
                   </div>
                   <span>Processing Context...</span>
              </div>
           )}
        </div>

        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 8.5 }}
           className="zorvyn-card p-16 mt-24 bg-zorvyn-glow border-none relative overflow-hidden w-full max-w-[1200px] mx-auto"
        >
           <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-12">
              <div className="space-y-6">
                 <h3 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase">Trajectory Out of Sync?</h3>
                 <p className="text-white/80 max-w-xl text-xl leading-relaxed font-medium">Let's recalibrate your weekend spending habits to perfectly match your Goa trip manifest. Initiate micro-adjustment sequence now.</p>
                 <button className="px-12 py-5 bg-white text-zorvyn-950 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl mt-4">Initiate Sync</button>
              </div>
              <motion.div
                 animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                 transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                 className="p-24 bg-white/30 rounded-full blur-[120px] absolute -right-20 -bottom-20 pointer-events-none"
              />
              <Zap size={180} className="text-white absolute -right-10 -bottom-10 opacity-10 rotate-12" />
           </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CoachPage;
