import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Wallet, Zap, Brain, Shield } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden mesh-bg noise-overlay">
      {/* Background Glows */}
      <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-zorvyn-blue rounded-full blur-[100px] opacity-10 animate-pulse-slow" />
      <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-zorvyn-purple rounded-full blur-[100px] opacity-10 animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* Floating Elements Layout */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <FloatingIcon icon={<Wallet className="text-zorvyn-blue" />} x="12%" y="24%" delay={0} />
        <FloatingIcon icon={<Shield className="text-zorvyn-purple" />} x="82%" y="15%" delay={2} />
        <FloatingIcon icon={<Zap className="text-zorvyn-cyan" />} x="72%" y="78%" delay={1} />
        <FloatingIcon icon={<Brain className="text-zorvyn-orange" />} x="18%" y="72%" delay={3} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "circOut" }}
        className="relative z-10 text-center px-6 max-w-4xl"
      >
        <motion.div
           initial={{ scale: 0.9, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           transition={{ delay: 0.2 }}
           className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass-gradient border border-white/10 mb-10 shadow-glow-border group cursor-default"
        >
           <div className="w-2 h-2 rounded-full bg-zorvyn-blue shadow-zorvyn-blue animate-pulse" />
           <span className="text-xs font-bold tracking-[0.2em] uppercase text-slate-400 group-hover:text-white transition-colors duration-500">Zorvyn Interface v1.0</span>
        </motion.div>

        <h1 className="text-6xl md:text-8xl font-black mb-10 leading-[0.95] tracking-tighter">
           Feel your money.<br />
           <span className="zorvyn-gradient-text italic tracking-wider">Don’t just track it.</span>
        </h1>

        <p className="text-lg md:text-2xl text-slate-400 max-w-2xl mx-auto mb-14 leading-relaxed text-balance font-medium selection:bg-zorvyn-purple/40">
           Welcome to the future of personal resonance. Zorvyn transforms data into feelings, metrics into stories, and spreadsheets into a visual dream.
        </p>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(59,130,246,0.5)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/dashboard')}
          className="btn-zorvyn group py-5 px-12 text-xl"
        >
          <span>Enter The Experience</span>
          <ArrowRight className="group-hover:translate-x-1.5 transition-transform duration-500" />
        </motion.button>
      </motion.div>

      {/* Decorative Lines or Grid if any */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-zorvyn-950 to-transparent pointer-events-none" />
    </div>
  );
};

const FloatingIcon = ({ icon, delay, x, y }: { icon: React.ReactNode, delay: number, x: string, y: string }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{
      opacity: [0, 1, 1, 0],
      y: ["0%", "-10%", "0%"],
      rotate: [0, 15, -15, 0],
    }}
    transition={{
      duration: 12,
      repeat: Infinity,
      delay,
      ease: "easeInOut"
    }}
    className="absolute text-3xl"
    style={{ left: x, top: y }}
  >
    {icon}
  </motion.div>
);

export default LandingPage;
