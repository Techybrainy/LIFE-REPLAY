import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Tag, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../contexts/AuthContext';
import { processEntry, AIResult } from '../services/gemini';

export const EntryForm: React.FC<{ onSuccess: () => void }> = ({ onSuccess }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !user) return;

    setLoading(true);
    setError(null);

    try {
      const tagList = tags.split(',').map(t => t.trim()).filter(t => t !== '');
      
      // Step 1: Process with AI
      const aiResponse: AIResult = await processEntry(content, tagList);

      // Step 2: Save to Firestore
      await addDoc(collection(db, 'entries'), {
        userId: user.uid,
        content,
        tags: tagList,
        date: new Date().toISOString(),
        narrative: aiResponse.narrative,
        scenarios: aiResponse.scenarios,
        insights: {
          emotional: aiResponse.emotionalInsight,
          productivity: aiResponse.productivityInsight
        },
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      setContent('');
      setTags('');
      onSuccess();
    } catch (err: any) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-lg mx-auto"
    >
      <div className="mb-10 text-center">
        <h2 className="serif italic text-3xl mb-2">Write Today's Chapter</h2>
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted">The paper is waiting.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-muted mb-3 italic">Raw events and reflections</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-64 p-6 bg-paper border border-ink focus:shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] transition-all resize-none placeholder:text-muted/40 text-sm leading-relaxed"
            placeholder="I stepped out at 8:14 AM and noticed..."
            required
          />
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-muted mb-3 italic">Relevant Tags (optional)</label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full p-4 bg-paper border border-ink focus:shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] transition-all text-xs"
            placeholder="morning, city, reflection"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !content.trim()}
          className="w-full py-4 border border-ink text-[11px] uppercase tracking-[0.3em] font-black hover:bg-ink hover:text-paper transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin mx-auto" />
          ) : (
            'Commit to Timeline'
          )}
        </button>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center p-4 border border-red-200 text-red-500 text-[10px] uppercase tracking-widest bg-red-50"
            >
              System Error: {error}
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  );
};
