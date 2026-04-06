import { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { useStore } from '../store';
import Navbar from '../components/Navbar';
import { TrendingUp, Filter } from 'lucide-react';

const AnalyticsPage = () => {
  const { analytics } = useStore();
  const [timeframe, setTimeframe] = useState<'Weekly' | 'Monthly'>('Monthly');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="zorvyn-card p-6 !bg-zorvyn-800/90 !backdrop-blur-md border !border-white/10 shadow-2xl">
          <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">{label}</p>
          <p className="text-2xl font-black text-white tabular-nums">₹{payload[0].value.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-zorvyn-950 pt-36 pb-32 px-6 md:px-12 overflow-hidden mesh-bg noise-overlay">
      <Navbar />

      <div className="max-w-[1400px] mx-auto space-y-12 relative z-10 w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
           <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
           >
              <h1 className="text-5xl md:text-6xl font-black mb-4 uppercase tracking-tighter">FINANCIAL <span className="zorvyn-gradient-text italic tracking-widest">REPORTS</span></h1>
              <p className="text-slate-400 font-medium max-w-lg text-lg">Deep analysis of your spending patterns and category distribution, cleanly visualized.</p>
           </motion.div>

           <div className="flex bg-white/5 border border-white/10 rounded-2xl p-1.5 shrink-0">
               {['Weekly', 'Monthly'].map((t) => (
                 <button
                   key={t}
                   onClick={() => setTimeframe(t as any)}
                   className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                     timeframe === t ? 'bg-zorvyn-primary text-white shadow-zorvyn-blue' : 'text-slate-500 hover:text-white'
                   }`}
                 >
                   {t}
                 </button>
               ))}
           </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
           
           {/* Main Spending Line Chart */}
           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             className="zorvyn-card lg:col-span-8 p-10 md:p-12"
           >
              <div className="flex items-center justify-between mb-12">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-zorvyn-blue/20 flex items-center justify-center text-zorvyn-blue shadow-zorvyn-blue/10">
                       <TrendingUp size={24} />
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tight">Spending Trend</h3>
                 </div>
                 <div className="flex items-center gap-2 px-4 py-1.5 bg-zorvyn-green/10 border border-zorvyn-green/20 rounded-full">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zorvyn-green">Efficient Flow</span>
                 </div>
              </div>

              <div className="h-[400px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={analytics.monthly} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
                       <defs>
                          <linearGradient id="lineGlow" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                             <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: 900 }} dy={20} />
                       <YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: 900 }} dx={-10} />
                       <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }} />
                       <Line 
                         type="monotone" 
                         dataKey="spent" 
                         stroke="#3b82f6" 
                         strokeWidth={5} 
                         dot={{ r: 8, fill: '#3b82f6', strokeWidth: 3, stroke: '#020617' }} 
                         activeDot={{ r: 10, strokeWidth: 0, fill: '#22d3ee' }} 
                       />
                    </LineChart>
                 </ResponsiveContainer>
              </div>
           </motion.div>

           {/* Category Bar Chart */}
           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="zorvyn-card lg:col-span-4 p-10 md:p-12"
           >
              <div className="flex items-center gap-4 mb-12">
                 <div className="w-12 h-12 rounded-2xl bg-zorvyn-purple/20 flex items-center justify-center text-zorvyn-purple shadow-zorvyn-purple/10">
                    <Filter size={24} />
                 </div>
                 <h3 className="text-2xl font-black uppercase tracking-tight">CapEx Split</h3>
              </div>

              <div className="h-[400px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analytics.categories} layout="vertical" margin={{ left: -20 }}>
                       <XAxis type="number" hide />
                       <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 800 }} width={90} />
                       <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} content={<CustomTooltip />} />
                       <Bar dataKey="value" radius={[0, 12, 12, 0]} barSize={32}>
                          {analytics.categories.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                       </Bar>
                    </BarChart>
                 </ResponsiveContainer>
              </div>
           </motion.div>
        </div>

        {/* Lower Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8">
           <HighlightCard title="Avg Daily Outflow" value="₹890" sub="Decreasing by 12%" color="blue" />
           <HighlightCard title="Largest Surge" value="₹4,500" sub="Food Delivery (Mar)" color="purple" />
           <HighlightCard title="Reserves Stability" value="84%" sub="Healthy Momentum" color="cyan" />
        </div>
      </div>
    </div>
  );
};

const HighlightCard = ({ title, value, sub, color }: any) => (
  <motion.div 
    whileHover={{ y: -8 }}
    className="zorvyn-card p-10 md:p-12 group overflow-hidden"
  >
     <div className="relative z-10 space-y-4">
        <p className="text-[11px] font-black uppercase tracking-[0.4em] text-white/40 group-hover:text-white/60 transition-colors uppercase flex items-center gap-2">
           <div className={`w-2 h-2 rounded-full bg-zorvyn-${color} shadow-[0_0_10px] shadow-zorvyn-${color}`} />
           {title}
        </p>
        <h3 className="text-4xl lg:text-5xl font-black tabular-nums">{value}</h3>
        <p className="text-sm font-bold text-slate-400 group-hover:text-slate-200 transition-colors">{sub}</p>
     </div>
     <div className={`absolute -right-10 -bottom-10 w-32 h-32 bg-zorvyn-${color}/15 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700`} />
  </motion.div>
);

export default AnalyticsPage;
