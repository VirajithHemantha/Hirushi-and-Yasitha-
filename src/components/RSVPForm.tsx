import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Heart } from 'lucide-react';
import { toast } from 'sonner';
import { OrnateCard, SectionTitle } from './Florals';
import { WEDDING, sendToSheet } from '../config';

interface RSVPFormProps {
  inviteeName?: string;
}

export const inputCls =
  'w-full bg-white/75 rounded-xl border border-gold/50 px-4 py-3 text-ink font-serif text-lg focus:outline-none focus:border-rosewood focus:ring-2 focus:ring-rose/60 placeholder:text-ink/35 placeholder:italic';
export const labelCls = 'font-sans text-[10px] sm:text-xs tracking-[0.2em] uppercase text-gold-dark';

const ACCEPT = 'Joyfully Accept';
const DECLINE = 'Regretfully Decline';

export const RSVPForm: React.FC<RSVPFormProps> = ({ inviteeName = '' }) => {
  const [form, setForm] = useState({
    name: inviteeName,
    phone: '',
    attendance: ACCEPT,
    guests: '1',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const attending = form.attendance === ACCEPT;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setStatus('loading');
    try {
      await sendToSheet({
        sheet: 'RSVP',
        name: form.name.trim(),
        phone: form.phone.trim(),
        attendance: form.attendance,
        guests: attending ? form.guests : '0',
        message: form.message.trim(),
        invitedAs: inviteeName,
      });
      setStatus('success');
      toast.success('Your RSVP has been received. Thank you!');
    } catch (err) {
      console.error('RSVP error:', err);
      setStatus('idle');
      toast.error('Could not send your RSVP. Please try again.');
    }
  };

  return (
    <section className="px-5 py-14 sm:py-20">
      <OrnateCard>
        <SectionTitle
          title="Kindly Respond"
          subtitle={WEDDING.rsvpBy ? `Please confirm by ${WEDDING.rsvpBy}` : 'We would love to know if you can join us'}
        />

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10">
              <Heart className="w-8 h-8 mx-auto text-rosewood fill-rose/60" />
              <h3 className="font-display text-5xl text-rosewood mt-3">Thank You</h3>
              <p className="font-serif italic text-lg text-ink mt-3">
                {attending
                  ? 'Your response has been received. We look forward to celebrating with you!'
                  : 'Thank you for letting us know. You will be missed!'}
              </p>
              <button onClick={() => setStatus('idle')}
                className="mt-6 font-sans text-[10px] tracking-[0.2em] uppercase text-rosewood border-b border-rosewood pb-1">
                Update Response
              </button>
            </motion.div>
          ) : (
            <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
              <label className="flex flex-col gap-2">
                <span className={labelCls}>Full Name</span>
                <input required className={inputCls} placeholder="Your name" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>

              <label className="flex flex-col gap-2">
                <span className={labelCls}>Phone (optional)</span>
                <input type="tel" className={inputCls} placeholder="07X XXX XXXX" value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </label>

              <fieldset className="flex flex-col gap-2">
                <legend className={`${labelCls} mb-2`}>Will you attend?</legend>
                <div className="grid grid-cols-2 gap-3">
                  {[ACCEPT, DECLINE].map((opt) => (
                    <button type="button" key={opt} onClick={() => setForm({ ...form, attendance: opt })}
                      aria-pressed={form.attendance === opt}
                      className={`rounded-xl border px-3 py-3 font-serif text-base sm:text-lg transition-colors ${
                        form.attendance === opt
                          ? 'btn-rose'
                          : 'bg-white/75 text-rosewood border-gold/50 hover:border-rosewood'
                      }`}>
                      {opt}
                    </button>
                  ))}
                </div>
              </fieldset>

              {attending && (
                <label className="flex flex-col gap-2">
                  <span className={labelCls}>Number of Guests</span>
                  <select className={inputCls} value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}>
                    {Array.from({ length: 10 }, (_, i) => String(i + 1)).map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </label>
              )}

              <label className="flex flex-col gap-2">
                <span className={labelCls}>Note (optional)</span>
                <textarea rows={2} className={`${inputCls} resize-none`} placeholder="Anything we should know?"
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </label>

              <button type="submit" disabled={status === 'loading'}
                className="btn-rose mt-2 self-center inline-flex items-center gap-2 rounded-full px-12 py-4 font-sans text-xs tracking-[0.3em] uppercase disabled:opacity-60">
                {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send RSVP'}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </OrnateCard>
    </section>
  );
};
