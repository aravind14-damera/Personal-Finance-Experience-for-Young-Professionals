
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { Wallet, Utensils, Plane, ShoppingBag, Receipt, Sparkles, ArrowDownRight } from 'lucide-react';

const FlowPage = () => {
  const flows = [
    { name: 'Food', percent: 35, color: '#3b82f6', icon: <Utensils size={24} />, angle: -90 }, 
    { name: 'Travel', percent: 20, color: '#8b5cf6', icon: <Plane size={24} />, angle: 0 },    
    { name: 'Shopping', percent: 25, color: '#22d3ee', icon: <ShoppingBag size={24} />, angle: 90 }, 
    { name: 'Bills', percent: 20, color: '#10b981', icon: <Receipt size={24} />, angle: 180 }, 
  ];

  const CX = 600;
  const CY = 350;
  const R = 280; 

  return (
    <div className="min-h-screen bg-zorvyn-950 pt-36 pb-32 px-6 md:px-12 overflow-x-hidden mesh-bg noise-overlay">
      <Navbar />

      <div className="max-w-[1400px] mx-auto flex flex-col items-center w-full">
        
        {/* 1. Header Section */}
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center mb-10 w-full"
        >
           <h1 className="text-5xl md:text-6xl font-black mb-6 uppercase tracking-tighter">DISTRIBUTION <span className="zorvyn-gradient-text italic tracking-widest">JOURNEY</span></h1>
           <p className="text-slate-400 text-lg max-w-xl mx-auto font-medium">Clear, symmetrical visualization of your monthly capital allocation.</p>
        </motion.div>

        {/* 2. Flow Visualization Section (Center Piece) */}
        <div className="relative h-[750px] w-full flex items-center justify-center my-10 max-w-[1200px] mx-auto">
           
           {/* Center Reservoir */}
           <motion.div
             initial={{ scale: 0 }}
             animate={{ scale: 1 }}
             className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
           >
              <div className="relative">
                 <motion.div 
                    animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute inset-0 bg-zorvyn-blue rounded-full blur-3xl scale-150"
                 />
                 <div className="w-56 h-56 rounded-full bg-zorvyn-glow flex items-center justify-center shadow-zorvyn-blue relative z-10 border border-white/20">
                    <Wallet size={72} className="text-white relative z-10" />
                    <div className="absolute -bottom-16 text-[11px] font-black tracking-[0.6em] uppercase text-white/40 whitespace-nowrap">Primary Source</div>
                 </div>
              </div>
           </motion.div>

           {/* SVG Radial Connections */}
           <svg 
             viewBox="0 0 1200 700" 
             preserveAspectRatio="xMidYMid meet"
             className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-10"
           >
              <defs>
                 <linearGradient id="path-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(59, 130, 246, 0)" />
                    <stop offset="50%" stopColor="rgba(59, 130, 246, 0.2)" />
                    <stop offset="100%" stopColor="rgba(59, 130, 246, 0.05)" />
                 </linearGradient>
              </defs>

              {flows.map((flow, i) => {
                const angleRad = (flow.angle) * (Math.PI / 180);
                const tx = CX + Math.cos(angleRad) * R;
                const ty = CY + Math.sin(angleRad) * R;

                return (
                  <g key={flow.name}>
                    {/* Connection Line */}
                    <motion.line
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.3 }}
                      transition={{ duration: 1, delay: i * 0.15 }}
                      x1={CX} y1={CY} x2={tx} y2={ty}
                      stroke="url(#path-grad)"
                      strokeWidth="2"
                    />
                    {/* Animated Flow Particle */}
                    <motion.circle r="4" fill="#3b82f6" fillOpacity="0.8">
                      <animateMotion
                        dur={`${2.5 + i * 0.5}s`}
                        repeatCount="indefinite"
                        path={`M ${CX} ${CY} L ${tx} ${ty}`}
                      />
                    </motion.circle>
                  </g>
                );
              })}
           </svg>

           {/* Radial Category Nodes */}
           {flows.map((flow, i) => {
                const angleRad = (flow.angle) * (Math.PI / 180);
                const style = {
                    left: `calc(50% + ${(Math.cos(angleRad) * R / 12).toFixed(2)}%)`,
                    top: `calc(50% + ${(Math.sin(angleRad) * R / 7).toFixed(2)}%)`,
                };

                return (
                   <motion.div
                     key={flow.name}
                     initial={{ opacity: 0, scale: 0.8, y: 20 }}
                     animate={{ opacity: 1, scale: 1, y: 0 }}
                     transition={{ delay: 0.6 + i * 0.15, type: 'spring', damping: 20 }}
                     style={style}
                     className="absolute -translate-x-1/2 -translate-y-1/2 z-40 group"
                   >
                     <div className="zorvyn-card w-40 h-40 flex flex-col items-center justify-center border-white/10 text-center shadow-2xl cursor-default group-hover:border-zorvyn-blue/40 rounded-[2.5rem] transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-1">
                        <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center text-slate-400 group-hover:bg-zorvyn-primary group-hover:text-white transition-all duration-700 mb-3 shadow-inner">
                           {flow.icon}
                        </div>
                        <div className="space-y-0.5">
                           <div className="text-[11px] uppercase font-black tracking-[0.3em] text-white/30 truncate group-hover:text-white/60 transition-colors uppercase">{flow.name}</div>
                           <div className="text-2xl font-black tabular-nums">{flow.percent}%</div>
                        </div>
                     </div>
                   </motion.div>
                );
           })}
        </div>

        {/* 3. Insight Section (Bottom) */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 1.5, duration: 1 }}
           className="mt-16 w-full max-w-[1200px] zorvyn-card p-12 md:p-14 border-zorvyn-blue/10 group bg-white/[0.02]"
        >
           <div className="flex flex-col md:flex-row items-center gap-10">
              <div className={`w-24 h-24 rounded-3xl bg-zorvyn-blue/10 flex items-center justify-center text-zorvyn-blue shadow-zorvyn-blue/10 animate-float-slow shrink-0`}>
                <Sparkles size={44} />
              </div>
              <div className="space-y-4 flex-1 text-center md:text-left">
                 <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-zorvyn-cyan/10 rounded-lg mb-2 border border-zorvyn-cyan/20">
                    <ArrowDownRight size={16} className="text-zorvyn-cyan" />
                    <span className="text-[11px] font-black uppercase tracking-[0.4em] text-zorvyn-cyan">Flow Optimization</span>
                 </div>
                 <p className="text-2xl md:text-3xl font-medium text-slate-300 leading-relaxed italic">
                    Analysis reveals a <span className="text-white font-black">symmetrical imbalance</span>. Redirecting 10% from <span className="text-zorvyn-blue font-black underline decoration-2 underline-offset-4">Food</span> to <span className="text-zorvyn-green font-black underline decoration-2 underline-offset-4">Savings</span> will secure your Goa Trip manifest 20 days faster.
                 </p>
              </div>
           </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FlowPage;
