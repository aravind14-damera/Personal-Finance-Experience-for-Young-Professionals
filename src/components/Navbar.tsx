import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Waypoints, Target, MessageSquareCode, Sparkles, BarChart3 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  return (
    <nav className="fixed top-8 left-0 right-0 z-[100] flex justify-center pointer-events-none">
      <div className="max-w-xl w-full flex items-center justify-between bg-zorvyn-950/40 backdrop-blur-3xl border border-white/10 rounded-full px-4 py-2 shadow-2xl pointer-events-auto relative overflow-hidden group">
        {/* Animated Glow Border */}
        <div className="absolute inset-0 rounded-full border border-zorvyn-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        <Link to="/" className="flex items-center gap-2 pl-2">
            <div className="w-8 h-8 rounded-full bg-zorvyn-primary flex items-center justify-center shadow-zorvyn-blue">
                <Sparkles size={16} className="text-white" />
            </div>
            <span className="text-lg font-black tracking-tight zorvyn-gradient-text uppercase text-sm">Zorvyn</span>
        </Link>

        <div className="flex items-center gap-0.5">
          <NavItem to="/dashboard" icon={<LayoutDashboard size={18} />} label="Activity" />
          <NavItem to="/flow" icon={<Waypoints size={18} />} label="Journey" />
          <NavItem to="/analytics" icon={<BarChart3 size={18} />} label="Reports" />
          <NavItem to="/goals" icon={<Target size={18} />} label="Dreams" />
          <NavItem to="/coach" icon={<MessageSquareCode size={18} />} label="Coach" />
        </div>
      </div>
    </nav>
  );
};

const NavItem = ({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      cn(
        "nav-link flex flex-col md:flex-row items-center gap-1.5",
        isActive ? "active" : ""
      )
    }
  >
    {({ isActive }) => (
      <>
        {isActive && (
          <motion.div
            layoutId="nav-bg"
            className="absolute inset-0 rounded-full bg-white/5 border border-white/5 shadow-inner"
            transition={{ type: "spring", bounce: 0.15, duration: 0.8 }}
          />
        )}
        {icon}
        <span className="text-[10px] md:text-sm">{label}</span>
        {isActive && (
           <motion.div
              layoutId="nav-glow"
              className="absolute bottom-1 w-1 h-1 rounded-full bg-zorvyn-blue shadow-zorvyn-blue"
           />
        )}
      </>
    )}
  </NavLink>
);

export default Navbar;
