import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav className="h-[80px] border-b border-ink flex items-center justify-between px-8 bg-paper z-10 shrink-0">
      <div className="flex items-center gap-12">
        <h1 className="text-2xl font-bold tracking-tighter uppercase flex items-center gap-2">
          Life Replay 
          <span className="text-[10px] align-top font-normal border border-ink px-1.5 py-0.5 leading-none">AI</span>
        </h1>
        <div className="hidden md:flex space-x-8 text-[11px] uppercase tracking-[0.2em] font-semibold">
          <span className="border-b border-ink pb-1 cursor-pointer">Dashboard</span>
          <span className="opacity-40 hover:opacity-100 transition-opacity cursor-pointer">Archives</span>
          <span className="opacity-40 hover:opacity-100 transition-opacity cursor-pointer">Predictions</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <span className="text-[10px] uppercase tracking-widest font-semibold opacity-40 hidden sm:block">
          {new Date().toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
        </span>
        
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-ink flex items-center justify-center text-paper text-[10px] border border-ink overflow-hidden">
            {user.photoURL ? (
              <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover" />
            ) : (
              user.displayName?.charAt(0) || 'U'
            )}
          </div>
          <button
            onClick={logout}
            className="text-[10px] uppercase tracking-widest font-bold hover:underline"
          >
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  );
};
