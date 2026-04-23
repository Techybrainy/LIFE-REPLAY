import React, { useEffect, useState } from 'react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../contexts/AuthContext';
import { EntryForm } from './EntryForm';
import { EntryCard } from './EntryCard';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, History, Plus, Search, Filter, Loader2, Sparkles } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'entries'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setEntries(data);
      if (data.length > 0 && !selectedEntryId) {
        setSelectedEntryId(data[0].id);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const filteredEntries = entries.filter(entry => 
    entry.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.tags.some((tag: string) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const selectedEntry = entries.find(e => e.id === selectedEntryId);


  return (
    <div className="h-full flex overflow-hidden">
      {/* Left Sidebar: Recent Chapters */}
      <aside className="w-[300px] border-r border-ink flex flex-col bg-white overflow-y-auto shrink-0">
        <div className="p-6 border-b border-ink bg-paper sticky top-0 z-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted">Recent Chapters</h2>
            <button 
              onClick={() => setShowForm(!showForm)}
              className="p-1 border border-ink hover:bg-ink hover:text-paper transition-all"
            >
              <Plus className={`w-3 h-3 ${showForm ? 'rotate-45' : ''} transition-transform`} />
            </button>
          </div>
          
          <div className="relative group mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-muted" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-4 py-2 bg-white border border-ink/10 text-[11px] outline-none"
            />
          </div>
        </div>

        <div className="flex-1 p-6 space-y-8">
          {entries.length > 0 ? (
            entries.slice(0, 10).map((entry) => (
              <div 
                key={entry.id} 
                onClick={() => setSelectedEntryId(entry.id)}
                className={`group cursor-pointer transition-opacity ${selectedEntryId && selectedEntryId !== entry.id ? 'opacity-40 hover:opacity-100' : ''}`}
              >
                <span className="text-[9px] uppercase tracking-widest block opacity-50 mb-1">
                  {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                </span>
                <h3 className="serif italic text-lg leading-tight group-hover:underline">
                  {entry.narrative.split('.')[0]}.
                </h3>
                <p className="text-[11px] text-muted mt-1 line-clamp-2">
                  {entry.content}
                </p>
              </div>
            ))
          ) : (
            <p className="text-[11px] text-muted italic">No memories recorded yet.</p>
          )}
        </div>
        
        <div className="p-6 bg-ink text-paper mt-auto shrink-0">
          <div className="flex justify-between items-end mb-2">
            <span className="text-[10px] uppercase tracking-widest uppercase">Perspective Depth</span>
            <span className="text-[10px]">{entries.length}%</span>
          </div>
          <div className="w-full h-px bg-paper/20">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(entries.length, 100)}%` }}
              className="h-full bg-paper" 
            />
          </div>
        </div>
      </aside>

      {/* Center: Main Narrative / Form */}
      <section className="flex-1 flex flex-col bg-white overflow-y-auto">
        {showForm ? (
          <div className="max-w-xl mx-auto w-full py-10 px-8">
            <EntryForm onSuccess={() => setShowForm(false)} />
          </div>
        ) : loading ? (
          <div className="h-full flex items-center justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-ink" />
          </div>
        ) : selectedEntry ? (
          <div className="p-10 lg:p-20">
            <EntryCard entry={selectedEntry} />
          </div>
        ) : entries.length > 0 ? (
          <div className="p-10 lg:p-20">
             <EntryCard entry={entries[0]} />
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-10">
            <h2 className="serif text-4xl mb-4 italic">The page is blank.</h2>
            <p className="text-muted text-[12px] uppercase tracking-widest mb-8">Begin your narrative today.</p>
            <button 
              onClick={() => setShowForm(true)}
              className="px-10 py-4 border border-ink text-[11px] uppercase tracking-widest font-bold hover:bg-ink hover:text-paper transition-all"
            >
              Start Recording
            </button>
          </div>
        )}
      </section>

      {/* Right Sidebar: Prediction / What If (Conditional) */}
      {selectedEntry && (
        <aside className="w-[320px] border-l border-ink bg-paper flex flex-col overflow-y-auto hidden xl:flex shrink-0">
          <div className="p-8 border-b border-ink">
            <h2 className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted mb-6">The Multiverse (Optional Paths)</h2>
            <div className="space-y-6">
              {selectedEntry.scenarios.map((scenario: string, idx: number) => (
                <div key={idx} className="p-5 border border-ink/10 bg-white rounded-sm hover:bg-zinc-50 transition-colors">
                  <h4 className="text-[10px] font-bold uppercase mb-2 tracking-tight">Scenario {String.fromCharCode(65 + idx)}</h4>
                  <p className="text-[11px] leading-relaxed text-muted italic serif">
                    "{scenario}"
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-8">
            <h2 className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted mb-6">Emotional pulse</h2>
            <div className="grid grid-cols-2 gap-px bg-ink/10 border border-ink/10">
              <div className="bg-paper p-4 text-center">
                <span className="block text-2xl serif">84%</span>
                <span className="text-[8px] uppercase tracking-widest opacity-60">Clarity</span>
              </div>
              <div className="bg-paper p-4 text-center">
                <span className="block text-2xl serif">High</span>
                <span className="text-[8px] uppercase tracking-widest opacity-60">Impact</span>
              </div>
            </div>
            
            <div className="mt-10">
              <h3 className="text-[10px] uppercase font-bold mb-4 tracking-widest">Future Projection</h3>
              <p className="text-[11px] leading-relaxed text-muted italic serif">
                {selectedEntry.insights.productivity}
              </p>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
};
