import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Tag, BookOpen, Repeat, Brain, Zap, Clock } from 'lucide-react';

interface Entry {
  id: string;
  content: string;
  date: string;
  tags: string[];
  narrative: string;
  scenarios: string[];
  insights: {
    emotional: string;
    productivity: string;
  };
}

export const EntryCard: React.FC<{ entry: Entry }> = ({ entry }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto w-full group"
    >
      <div className="mb-10">
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-muted block mb-4">
          Chapter from {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'long' })}
        </span>
        
        <h2 className="serif text-5xl md:text-6xl font-normal leading-[1.05] tracking-tight mb-8">
          {entry.narrative.split('.')[0]}.
        </h2>
        
        <div className="flex flex-wrap gap-2 mb-12">
          {entry.tags.map(tag => (
            <span key={tag} className="text-[9px] bg-paper border border-ink px-2 py-1 uppercase tracking-widest font-semibold">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="serif text-[19px] leading-[1.7] text-zinc-800 space-y-6 first-letter:text-6xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1">
        {entry.narrative.split('.').slice(1).join('.').trim().split('\n').map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-16 pt-10 border-t border-dotted border-ink/20">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px flex-1 bg-ink/10" />
          <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-muted italic">Author's Raw Reflection</span>
          <div className="h-px flex-1 bg-ink/10" />
        </div>
        <p className="text-[11px] text-muted leading-loose italic serif text-center max-w-lg mx-auto">
          &ldquo;{entry.content}&rdquo;
        </p>
      </div>
    </motion.div>
  );
};
