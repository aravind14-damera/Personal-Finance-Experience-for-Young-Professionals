
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { Palmtree, Laptop, Camera, Heart, CheckCircle2, Clock, Zap } from 'lucide-react';

const goals = [
  {
    id: 1,
    title: 'Goa Trip 🌴',
    description: 'Manifesting beach vibes and sunset dinners.',
    percent: 60,
    color: 'blue',
    icon: <Palmtree size={32} />,
    reward: 'Flight bookings next!',
    prediction: '2 months to reach goal',
    impact: 'Saving ₹150/day gets you there 18 days faster'
  },
  {
    id: 2,
    title: 'New Macbook 💻',
    description: 'The creative powerhouse you deserve.',
    percent: 30,
    color: 'purple',
    icon: <Laptop size={32} />,
    reward: '3 months away!',
    prediction: '5 months to reach goal',
    impact: 'Cutting weekend coffee hits goal 1 month sooner'
  },
  {
    id: 3,
    title: 'Camera Setup 📸',
    description: 'Starting the vlog journey. High quality only.',
    percent: 85,
    color: 'green',
    icon: <Camera size={32} />,
    reward: 'Almost there! ✨',
    prediction: '2 weeks to reach goal!',
    impact: 'You are perfectly on track'
  },
];

const GoalsPage = () => {
  return (
    <div className="min-h-screen bg-zorvyn-950 pt-36 pb-32 px-6 md:px-12 mesh-bg noise-overlay">
      <Navbar />

      <div className="max-w-[1400px] mx-auto w-full relative z-10">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="zorvyn-card p-12 md:p-20 text-center mb-16 border-none shadow-zorvyn-blue overflow-hidden relative"
        >
           <div className="absolute top-0 right-0 p-8 opacity-5 rotate-12">
             <Heart size={200} className="text-white" />
           </div>
           <div className="relative z-10">
              <h1 className="text-5xl md:text-7xl font-black mb-6 uppercase tracking-tighter">Your <span className="zorvyn-gradient-text italic tracking-widest">Dreams</span></h1>
              <p className="text-slate-400 max-w-xl text-lg mx-auto font-medium">Where is your energy headed next? Manifest your milestones with precision.</p>
           </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-12">
           {goals.map((goal, i) => (
             <motion.div
               key={goal.id}
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="zorvyn-card-glow group relative overflow-hidden"
             >
                <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-14 p-10 md:p-14 relative z-10">
                   <div className={`w-32 h-32 rounded-[2rem] flex items-center justify-center text-white shadow-2xl shrink-0 transition-transform duration-700 group-hover:scale-110
                     ${goal.color === 'blue' ? 'bg-zorvyn-blue/20 text-zorvyn-blue shadow-zorvyn-blue/20' :
                       goal.color === 'purple' ? 'bg-zorvyn-purple/20 text-zorvyn-purple shadow-zorvyn-purple/20' :
                       'bg-zorvyn-green/20 text-zorvyn-green shadow-zorvyn-green/20'
                     }`}
                   >
                     {goal.icon}
                   </div>

                   <div className="flex-1 space-y-8">
                      <div>
                         <h3 className="text-4xl md:text-5xl font-black mb-3 flex items-center gap-4 italic tracking-tight uppercase">
                           {goal.title}
                           {goal.percent >= 80 && (
                             <motion.div
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                             >
                               <CheckCircle2 size={36} className="text-zorvyn-green shadow-glow-green" />
                             </motion.div>
                           )}
                         </h3>
                         <p className="text-slate-400 text-lg font-medium tracking-wide">{goal.description}</p>
                      </div>

                      <div className="space-y-4">
                         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <span className="text-[11px] font-black uppercase tracking-[0.4em] opacity-40">Progress Momentum</span>
                            <div className="flex items-center gap-4">
                               <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-white/5 rounded-md text-slate-300">
                                  <Clock size={12} /> {goal.prediction}
                               </span>
                               <span className={`text-2xl font-black tabular-nums ${
                                   goal.color === 'blue' ? 'text-zorvyn-blue' :
                                   goal.color === 'purple' ? 'text-zorvyn-purple' :
                                   'text-zorvyn-green'
                               }`}>{goal.percent}%</span>
                            </div>
                         </div>
                         <div className="h-5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-1">
                            <motion.div
                               initial={{ width: 0 }}
                               animate={{ width: `${goal.percent}%` }}
                               transition={{ duration: 1.5, delay: 0.5 + i * 0.1, ease: "circOut" }}
                               className={`h-full rounded-full relative overflow-hidden
                                  ${goal.color === 'blue' ? 'bg-zorvyn-blue shadow-zorvyn-blue' :
                                    goal.color === 'purple' ? 'bg-zorvyn-purple shadow-zorvyn-purple' :
                                    'bg-zorvyn-green shadow-zorvyn-green'
                                  }`}
                            >
                               <div className="absolute inset-0 bg-white/20 blur-sm opacity-50" />
                            </motion.div>
                         </div>
                      </div>
                   </div>

                   <div className="lg:w-72 flex flex-col items-start lg:items-center justify-center gap-4 pt-6 lg:pt-0 lg:border-l border-white/10 lg:pl-10">
                      <div className="flex flex-col gap-2 w-full">
                         <div className="text-[10px] font-black uppercase tracking-[0.4em] text-zorvyn-cyan flex items-center gap-2">
                             <Zap size={14} /> Impact Preview
                         </div>
                         <p className="text-sm font-bold text-slate-300 bg-zorvyn-cyan/10 p-4 rounded-xl border border-zorvyn-cyan/20">
                            {goal.impact}
                         </p>
                      </div>
                   </div>
                </div>

                {/* Ambient Card Glow */}
                <div className={`absolute -right-20 -bottom-20 w-64 h-64 blur-[100px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none rounded-full
                   ${goal.color === 'blue' ? 'bg-zorvyn-blue' :
                     goal.color === 'purple' ? 'bg-zorvyn-purple' :
                     'bg-zorvyn-green'
                   }`} 
                />
             </motion.div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default GoalsPage;
