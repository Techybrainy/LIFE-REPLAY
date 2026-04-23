import React from 'react';
import { motion } from 'motion/react';
import { LogIn, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Login: React.FC = () => {
  const { signIn } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper p-8">
      <div className="max-w-4xl w-full flex flex-col items-center text-center space-y-12">
        <div className="flex flex-col items-center gap-4">
          <div className="border-2 border-ink p-4">
             <h1 className="text-3xl font-black tracking-tighter uppercase leading-none">
              Life Replay 
            </h1>
          </div>
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-muted italic">Chapter I: The Arrival</span>
        </div>

        <h2 className="serif text-6xl md:text-8xl font-normal leading-[0.9] tracking-tight max-w-2xl">
          Sometimes the best stories are the ones we <span className="italic">re-live</span>.
        </h2>
        
        <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-muted max-w-sm leading-loose">
          A journaling platform for narrative analysis, alternate simulations, and deep reflection.
        </p>

        <button
          onClick={signIn}
          className="flex items-center gap-4 border-2 border-ink px-12 py-5 hover:bg-ink hover:text-paper transition-all text-[11px] uppercase tracking-[0.3em] font-black group shadow-[8px_8px_0px_0px_rgba(26,26,26,1)] hover:shadow-none translate-x-[-4px] translate-y-[-4px] hover:translate-x-0 hover:translate-y-0"
        >
          Begin Your Narrative
        </button>

        <div className="pt-20 grid grid-cols-3 gap-12 opacity-20">
           <div className="h-px w-24 bg-ink" />
           <div className="h-px w-24 bg-ink" />
           <div className="h-px w-24 bg-ink" />
        </div>
      </div>
    </div>
  );
};
