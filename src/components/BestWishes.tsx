import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Heart } from 'lucide-react';
import { toast } from 'sonner';
import { OrnateCard, SectionTitle } from './Florals';
import { sendToSheet } from '../config';
import { inputCls, labelCls } from './RSVPForm';

interface BestWishesProps {
  inviteeName?: string;
}

/** Wishes are sent privately to the couple's Google Sheet — they are not shown on the site. */
export const BestWishes: React.FC<BestWishesProps> = ({ inviteeName = '' }) => {
  const [name, setName] = useState(inviteeName);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setStatus('loading');
    try {
      await sendToSheet({
        sheet: 'WISHES',
        name: name.trim(),
        message: message.trim(),
        invitedAs: inviteeName,
      });
      setStatus('success');
    } catch (err) {
      console.error('Wish error:', err);
      setStatus('idle');
      toast.error('Could not send your wishes. Please try again.');
    }
  };

  return (
    <section className="px-5 py-14 sm:py-20">
      <OrnateCard>
        <SectionTitle title="Blessings & Wishes" subtitle="A private note for the couple" />

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10">
              <Heart className="w-8 h-8 mx-auto text-rosewood fill-rose/60" />
              <h3 className="font-display text-5xl text-rosewood mt-3">Thank You</h3>
              <p className="font-serif italic text-lg text-ink mt-3">Your blessings and wishes mean the world to us.</p>
              <button onClick={() => { setStatus('idle'); setMessage(''); }}
                className="mt-6 font-sans text-[10px] tracking-[0.2em] uppercase text-rosewood border-b border-rosewood pb-1">
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
              <label className="flex flex-col gap-2">
                <span className={labelCls}>Your Name</span>
                <input required className={inputCls} placeholder="Your name" value={name}
                  onChange={(e) => setName(e.target.value)} />
              </label>
              <label className="flex flex-col gap-2">
                <span className={labelCls}>Your Message</span>
                <textarea required rows={4} className={`${inputCls} resize-none`}
                  placeholder="Write your blessings and wishes for the couple..."
                  value={message} onChange={(e) => setMessage(e.target.value)} />
              </label>
              <button type="submit" disabled={status === 'loading'}
                className="btn-rose mt-2 self-center inline-flex items-center gap-2 rounded-full px-12 py-4 font-sans text-xs tracking-[0.3em] uppercase disabled:opacity-60">
                {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send Wishes'}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </OrnateCard>
    </section>
  );
};
