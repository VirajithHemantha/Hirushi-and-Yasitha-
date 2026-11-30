import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Heart } from 'lucide-react';
import { toast } from 'sonner';
import { GoldDivider } from './Florals';
import { sendToSheet } from '../config';

interface BestWishesProps {
  inviteeName?: string;
}

const inputCls =
  'w-full bg-white/70 rounded-xl border border-gold/50 px-4 py-3 text-maroon-dark font-serif text-lg focus:outline-none focus:border-maroon focus:ring-2 focus:ring-rose/60 placeholder:text-maroon/40 placeholder:italic';
const labelCls = 'font-sans text-[10px] sm:text-xs tracking-[0.2em] uppercase text-gold-dark';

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
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="invite-card max-w-xl mx-auto rounded-3xl px-6 sm:px-10 py-12"
      >
        <div className="text-center">
          <h2 className="font-display text-5xl sm:text-6xl text-maroon">Duas &amp; Wishes</h2>
          <GoldDivider className="mx-auto my-4" />
          <p className="font-sans text-[10px] sm:text-xs tracking-[0.25em] uppercase text-maroon/80">
            Leave a message for the couple
          </p>
        </div>

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10">
              <Heart className="w-8 h-8 mx-auto text-maroon fill-maroon/20" />
              <h3 className="font-display text-5xl text-maroon mt-3">Thank You</h3>
              <p className="font-serif italic text-lg text-maroon-dark mt-3">Your duas and wishes mean the world to us.</p>
              <button onClick={() => { setStatus('idle'); setMessage(''); }}
                className="mt-6 font-sans text-[10px] tracking-[0.2em] uppercase text-maroon border-b border-maroon pb-1">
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
                  placeholder="Write your duas and wishes for the couple..."
                  value={message} onChange={(e) => setMessage(e.target.value)} />
              </label>
              <button type="submit" disabled={status === 'loading'}
                className="mt-2 self-center inline-flex items-center gap-2 rounded-full bg-maroon px-12 py-4 text-white font-sans text-xs tracking-[0.3em] uppercase hover:bg-maroon-dark transition-colors disabled:opacity-60">
                {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send Wishes'}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
