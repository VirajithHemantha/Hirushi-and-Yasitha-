import React, { useState } from 'react';
import { Copy, Link as LinkIcon, MessageCircle, ExternalLink, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { WEDDING, PREFIXES, type Prefix, getDisplayName } from '../config';
import { GoldDivider } from './Florals';

interface Generated {
  prefix: Prefix;
  name: string;
  displayName: string;
  link: string;
}

/** Builds the invitation URL: {baseURL}/{display name, URL-encoded} */
export function buildInviteLink(displayName: string, baseUrl = window.location.origin) {
  return `${baseUrl.replace(/\/+$/, '')}/${encodeURIComponent(displayName)}`;
}

/** WhatsApp message. The greeting always adds "Dear" exactly once. */
export function buildMessage(displayName: string, link: string) {
  return `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${WEDDING.groomName} & ${WEDDING.brideName}`;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Fallback for older browsers / non-HTTPS
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    if (!ok) throw new Error('copy failed');
  }
}

const fieldCls =
  'w-full rounded-xl border border-gold/50 bg-white px-4 py-3 font-serif text-lg text-maroon-dark focus:outline-none focus:border-maroon focus:ring-2 focus:ring-rose/60';
const labelCls = 'block mb-2 font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-dark';

export const Admin: React.FC = () => {
  const [prefix, setPrefix] = useState<Prefix>('Mr.');
  const [name, setName] = useState('');
  const [generated, setGenerated] = useState<Generated | null>(null);

  const isStale = !!generated && (generated.prefix !== prefix || generated.name !== name);
  const canCopy = !!generated && !isStale;
  const message = generated ? buildMessage(generated.displayName, generated.link) : '';

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = getDisplayName(prefix, name);
    if (!displayName) {
      toast.error('Please enter a guest name');
      return;
    }
    setGenerated({ prefix, name, displayName, link: buildInviteLink(displayName) });
    toast.success('Invitation link generated!');
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await copyText(text);
      toast.success(label);
    } catch {
      toast.error('Could not copy. Please select and copy manually.');
    }
  };

  const btn =
    'flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-sans text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors disabled:opacity-40 disabled:cursor-not-allowed';

  return (
    <div className="min-h-screen px-4 py-10 sm:py-14">
      <div className="max-w-2xl mx-auto">
        <a href="/" className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.15em] uppercase text-maroon hover:underline">
          <ArrowLeft className="w-4 h-4" /> View invitation
        </a>

        <header className="text-center mt-6 mb-8">
          <span className="font-sans text-[11px] tracking-[0.4em] uppercase text-gold-dark">Admin · Link Generator</span>
          <h1 className="font-display text-5xl sm:text-6xl text-maroon mt-2">
            {WEDDING.groomName} &amp; {WEDDING.brideName}
          </h1>
          <GoldDivider className="mx-auto mt-3" />
        </header>

        {/* Form */}
        <form onSubmit={handleGenerate} className="invite-card rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="grid sm:grid-cols-[180px_1fr] gap-5">
            <div>
              <label htmlFor="prefix" className={labelCls}>Select Prefix</label>
              <select id="prefix" className={fieldCls} value={prefix}
                onChange={(e) => setPrefix(e.target.value as Prefix)}>
                {PREFIXES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="guest" className={labelCls}>Guest Name</label>
              <input id="guest" className={fieldCls} placeholder="e.g. Sanjaya" value={name}
                onChange={(e) => setName(e.target.value)} autoComplete="off" />
            </div>
          </div>

          {name.trim() && (
            <p className="font-serif text-maroon">
              Display name: <strong>{getDisplayName(prefix, name)}</strong>
              {prefix === 'Dear' && <span className="text-maroon/60 italic"> (“Dear” is used in the greeting only)</span>}
            </p>
          )}

          <button type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-maroon py-4 text-white font-sans text-xs font-semibold tracking-[0.3em] uppercase hover:bg-maroon-dark transition-colors">
            <LinkIcon className="w-4 h-4" /> Generate Link
          </button>
        </form>

        {/* Result */}
        <section className="invite-card rounded-3xl p-6 sm:p-8 mt-6 space-y-5">
          {!generated ? (
            <p className="text-center font-serif italic text-maroon/60 py-6">
              Choose a prefix, enter the guest name and click <strong>Generate Link</strong>.
            </p>
          ) : (
            <>
              {isStale && (
                <p className="rounded-xl bg-rose-light border border-rose px-4 py-2 font-sans text-xs text-maroon">
                  Details changed — click <strong>Generate Link</strong> again to update.
                </p>
              )}

              <div>
                <span className={labelCls}>Generated Link</span>
                <div className="flex items-center gap-2 rounded-xl border border-gold/50 bg-white px-4 py-3">
                  <code className="flex-1 break-all text-sm text-maroon-dark">{generated.link}</code>
                  <a href={generated.link} target="_blank" rel="noreferrer" title="Open link" className="text-maroon shrink-0">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div>
                <span className={labelCls}>Greeting</span>
                <p className="font-serif text-2xl text-maroon">Dear {generated.displayName} ❤️</p>
                <p className="font-serif italic text-maroon/80 mt-1">
                  On the invitation: “We cordially invite <strong>{generated.displayName}</strong> to celebrate our special day with us.”
                </p>
              </div>

              <div>
                <span className={labelCls}>Full Message Preview</span>
                <pre className="whitespace-pre-wrap rounded-xl border border-gold/40 bg-white/80 p-4 font-sans text-sm leading-relaxed text-maroon-dark">
                  {message}
                </pre>
              </div>
            </>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button type="button" disabled={!canCopy} onClick={() => handleCopy(generated!.link, 'Link copied!')}
              className={`${btn} border border-maroon text-maroon hover:bg-maroon hover:text-white`}>
              <Copy className="w-4 h-4" /> Copy Link Only
            </button>
            <button type="button" disabled={!canCopy} onClick={() => handleCopy(message, 'Message copied!')}
              className={`${btn} bg-maroon text-white hover:bg-maroon-dark`}>
              <Copy className="w-4 h-4" /> Copy Full Message
            </button>
          </div>

          {canCopy && (
            <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-2 font-sans text-xs tracking-[0.15em] uppercase text-[#1f8f4e] hover:underline">
              <MessageCircle className="w-4 h-4" /> Send via WhatsApp
            </a>
          )}
        </section>
      </div>
    </div>
  );
};
