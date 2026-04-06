import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Utensils, Plane, ShoppingBag, Receipt, PiggyBank, Gamepad, Zap, LayoutDashboard, Calendar, Search } from 'lucide-react';
import { useStore, CATEGORIES } from '../store';
import type { Category } from '../store';
import Navbar from '../components/Navbar';

const categoryIcons: Record<Category, React.ReactNode> = {
  Food: <Utensils size={20} />,
  Travel: <Plane size={20} />,
  Shopping: <ShoppingBag size={20} />,
  Bills: <Receipt size={20} />,
  Savings: <PiggyBank size={20} />,
  Income: <Zap size={20} />,
  Entertainment: <Gamepad size={20} />,
};

const countUp = (start: number, end: number, duration: number, callback: (val: number) => void) => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        callback(Math.floor(progress * (end - start) + start));
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
};

const Dashboard = () => {
  const { stories, user } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [displayBalance, setDisplayBalance] = useState(0);

  useEffect(() => {
     countUp(0, user.balance, 1500, setDisplayBalance);
  }, [user.balance]);

  return (
    <div className="relative min-h-screen bg-zorvyn-950 pt-36 pb-32 px-6 md:px-12 overflow-hidden mesh-bg noise-overlay">
      <Navbar />

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 w-full">
        
        {/* Left Column: Summary */}
        <div className="lg:col-span-4 space-y-10">
           <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="zorvyn-card p-10 md:p-12 bg-zorvyn-primary border-none shadow-zorvyn-blue relative overflow-hidden"
           >
              <div className="absolute top-0 right-0 p-8 opacity-10">
                 <LayoutDashboard size={120} />
              </div>
              <div className="relative z-10 space-y-10">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3 px-4 py-2 bg-white/10 rounded-full w-fit">
                       <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                       <span className="text-[10px] font-black uppercase tracking-widest text-white/90">Active Balance</span>
                   </div>
                   
                   {/* Novel Feature: Spending Behavior Indicator */}
                   <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-zorvyn-950/20 rounded-lg">
                      <div className="w-1.5 h-1.5 rounded-full bg-zorvyn-green shadow-glow-green animate-pulse" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-white/70">Balanced Flow</span>
                   </div>
                </div>
                <div>
                   <p className="text-sm font-black text-white/50 mb-3 uppercase tracking-widest">Total Liquidity</p>
                   <h2 className="text-5xl md:text-7xl font-black tabular-nums tracking-tighter">₹{displayBalance.toLocaleString()}</h2>
                </div>
                <div className="flex items-center justify-between pt-8 border-t border-white/10">
                   <div>
                      <p className="text-[10px] font-black text-white/40 mb-1 uppercase tracking-widest">Monthly Goal</p>
                      <p className="text-2xl font-black text-white">84%</p>
                   </div>
                   <div className="text-right">
                      <p className="text-[10px] font-black text-white/40 mb-1 uppercase tracking-widest">Spend Outflow</p>
                      <p className="text-2xl font-black text-white/80 tabular-nums">₹{user.spentThisMonth.toLocaleString()}</p>
                   </div>
                </div>
              </div>
              {/* Dynamic Glow Layer */}
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/20 rounded-full blur-[80px]" />
           </motion.div>
        </div>

        {/* Right Column: Activity Feed */}
        <div className="lg:col-span-8 space-y-10">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-3xl font-black tracking-tighter flex items-center gap-4">
                 <div className="w-10 h-1.5 rounded-full bg-zorvyn-cyan shadow-zorvyn-cyan" />
                 ACTIVITY FEED
              </h3>
              <div className="flex items-center gap-6 text-xs font-black tracking-widest text-slate-500 uppercase">
                 <button className="flex items-center gap-2 hover:text-white transition-colors">
                     <Search size={16} /> Search
                 </button>
                 <span className="flex items-center gap-2 text-white bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                     <Calendar size={16} className="text-zorvyn-blue" /> This Month
                 </span>
              </div>
           </div>

           <div className="space-y-4">
              <AnimatePresence initial={false}>
                 {stories.map((story, index) => (
                   <StoryCard key={story.id} story={story} index={index} />
                 ))}
              </AnimatePresence>
           </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 180 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-12 right-12 w-24 h-24 rounded-full bg-zorvyn-glow flex items-center justify-center text-white shadow-zorvyn-blue z-[100] group overflow-hidden"
      >
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
        <Plus size={44} strokeWidth={3} className="relative z-10" />
        <div className="absolute inset-0 rounded-full border border-white/20 animate-ping opacity-20 pointer-events-none delay-150" />
        <div className="absolute inset-0 rounded-full border border-white/10 animate-ping opacity-10 pointer-events-none" />
      </motion.button>

      {/* Modal Overlay */}
      <AddExpenseModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

const StoryCard = ({ story, index }: { story: any, index: number }) => {
  const isExpense = story.type === 'expense';
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 8;
    const rotateY = ((centerX - x) / centerX) * 8;
    cardRef.current.style.setProperty('--rotate-x', `${rotateX}deg`);
    cardRef.current.style.setProperty('--rotate-y', `${rotateY}deg`);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--rotate-x', `0deg`);
    cardRef.current.style.setProperty('--rotate-y', `0deg`);
  };

  const getColorClass = (color: string) => {
    switch(color) {
        case 'green': return 'bg-zorvyn-green';
        case 'orange': return 'bg-zorvyn-orange';
        case 'cyan': return 'bg-zorvyn-cyan';
        default: return 'bg-zorvyn-blue';
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
      className="zorvyn-card-glow tilt-3d group"
    >
       <div className={`absolute left-0 top-0 bottom-0 w-2 ${getColorClass(story.color)} opacity-60 group-hover:opacity-100 transition-opacity`} />
       
       <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 py-6 px-10 relative z-10">
         <div className={`w-16 h-16 rounded-2xl flex items-center justify-center relative overflow-hidden shrink-0 transition-transform duration-500 group-hover:scale-110 shadow-lg
           ${story.color === 'green' ? 'bg-zorvyn-green/10 text-zorvyn-green shadow-zorvyn-green/10' :
             story.color === 'orange' ? 'bg-zorvyn-orange/10 text-zorvyn-orange shadow-zorvyn-orange/10' :
             story.color === 'cyan' ? 'bg-zorvyn-cyan/10 text-zorvyn-cyan shadow-zorvyn-cyan/10' :
             'bg-zorvyn-blue/10 text-zorvyn-blue shadow-zorvyn-blue/10'
           }`}
         >
           {story.category ? categoryIcons[story.category as Category] : <Zap size={24} />}
           <div className="absolute inset-0 bg-current opacity-5 blur-xl group-hover:opacity-20 animate-pulse" />
         </div>

         <div className="flex-1">
           <h4 className="font-black text-xl md:text-2xl leading-tight group-hover:text-white transition-colors duration-500 mb-2">
              {story.title}
           </h4>
           <div className="flex items-center gap-3 opacity-50 text-[10px] md:text-xs font-black uppercase tracking-widest text-slate-300">
              <span>{story.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              <div className="w-1.5 h-1.5 rounded-full bg-current" />
              <span>{story.type}</span>
           </div>
         </div>

         {(isExpense || story.type === 'milestone') && story.amount && (
           <div className="text-left sm:text-right mt-4 sm:mt-0">
              <span className="text-3xl font-black tracking-tighter tabular-nums text-white">
                 {isExpense ? '-' : '+'}₹{story.amount.toLocaleString()}
              </span>
           </div>
         )}
       </div>

       <div className="absolute inset-0 bg-zorvyn-glow opacity-0 group-hover:opacity-[0.04] transition-opacity duration-700 pointer-events-none" />
    </motion.div>
  );
};

const AddExpenseModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const addExpense = useStore(state => state.addExpense);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Shopping');
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;
    addExpense(Number(amount), category, note);
    setAmount('');
    setNote('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zorvyn-950/90 backdrop-blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="zorvyn-card w-full max-w-xl p-10 md:p-14 relative z-10 border-white/20 shadow-2xl shadow-zorvyn-blue/20 bg-zorvyn-900"
          >
            <button onClick={onClose} className="absolute top-8 right-8 text-white/30 hover:text-white transition-colors duration-500 bg-white/5 rounded-full p-2">
               <X size={24} />
            </button>

            <h2 className="text-4xl font-black mb-12 italic tracking-tighter flex items-center gap-4">
               <div className="w-14 h-14 rounded-2xl bg-zorvyn-glow flex items-center justify-center shadow-zorvyn-blue">
                 <Plus size={28} className="text-white" />
               </div>
               RECORD TRANSACTION
            </h2>

            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="group">
                <label className="text-xs font-black uppercase tracking-widest text-white/40 mb-4 block group-focus-within:text-zorvyn-cyan transition-colors">Amount (₹)</label>
                <div className="relative">
                  <input
                    autoFocus
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-transparent border-b-2 border-white/10 rounded-none py-6 text-6xl font-black focus:outline-none focus:border-zorvyn-blue transition-all duration-700 tabular-nums text-white"
                    placeholder="0"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-black uppercase tracking-widest text-white/40 mb-6 block">Classification</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`flex flex-col items-center gap-3 p-4 md:p-5 rounded-2xl border transition-all duration-500 overflow-hidden relative group
                        ${category === cat
                          ? 'bg-zorvyn-glow border-white/20 shadow-zorvyn-blue'
                          : 'bg-white/5 border-white/10 opacity-40 hover:opacity-100 hover:bg-white/10'
                      }`}
                    >
                      <div className="relative z-10 scale-125 mb-1">{categoryIcons[cat]}</div>
                      <span className="relative z-10 text-[10px] uppercase font-black tracking-widest">{cat}</span>
                      {category === cat && (
                         <motion.div layoutId="modal-glow" className="absolute inset-0 bg-white/10 blur-xl opacity-30" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="group">
                <label className="text-xs font-black uppercase tracking-widest text-white/40 mb-4 block group-focus-within:text-zorvyn-cyan transition-colors">Transaction Note</label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 px-8 text-xl font-bold focus:outline-none focus:border-zorvyn-blue focus:bg-white/[0.08] transition-all duration-700"
                  placeholder="What was this for?"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="btn-zorvyn w-full py-6 mt-4 text-xl tracking-widest uppercase italic font-black"
              >
                Save Record
              </motion.button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Dashboard;
