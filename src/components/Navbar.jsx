import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Upload, Info, Database } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/upload', label: 'Advanced Tools', icon: Database },
    { path: '/about', label: 'About', icon: Info },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 pointer-events-none">
      <div className="flex items-center space-x-1 px-4 py-2 bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl pointer-events-auto">
        <div className="flex items-center space-x-2 mr-4 pr-4 border-r border-white/10">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <Upload className="text-white" size={18} />
          </div>
          <span className="text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Plamaz</span>
        </div>
        
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                isActive
                  ? 'bg-indigo-500/20 text-indigo-400'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon size={18} />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
