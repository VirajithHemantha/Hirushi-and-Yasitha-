import { useState, useRef, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import { Toaster } from 'sonner';

import { WelcomeScreen } from './components/WelcomeScreen';
import { InvitationContent } from './components/InvitationContent';
import { Admin } from './components/Admin';
import { WEDDING, getGuestFromPath } from './config';

const isAdminRoute = () => window.location.pathname.replace(/\/+$/, '') === '/admin';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Guest name comes from /{name}; ?name= is kept for old links.
  const params = new URLSearchParams(window.location.search);
  const guestName =
    getGuestFromPath(window.location.pathname) ||
    `${params.get('title') || ''} ${params.get('name') || ''}`.trim();

  const ensureAudio = useCallback(() => {
    if (!WEDDING.musicUrl) return null;
    if (!audioRef.current) {
      audioRef.current = new Audio(WEDDING.musicUrl);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
    }
    return audioRef.current;
  }, []);

  useEffect(() => () => audioRef.current?.pause(), []);

  const handleOpen = useCallback(() => {
    ensureAudio()
      ?.play()
      .then(() => setIsMusicPlaying(true))
      .catch(() => setIsMusicPlaying(false));
    window.scrollTo(0, 0);
    setOpened(true);
  }, [ensureAudio]);

  const toggleMusic = useCallback(() => {
    const audio = ensureAudio();
    if (!audio) return;
    if (isMusicPlaying) audio.pause();
    else audio.play().catch(console.error);
    setIsMusicPlaying((p) => !p);
  }, [ensureAudio, isMusicPlaying]);

  if (isAdminRoute()) {
    return (
      <>
        <Toaster position="top-center" richColors />
        <Admin />
      </>
    );
  }

  return (
    <>
      <Toaster position="top-center" richColors />
      <InvitationContent
        active={opened}
        guestName={guestName}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={toggleMusic}
      />
      <AnimatePresence>
        {!opened && <WelcomeScreen key="welcome" guestName={guestName} onOpen={handleOpen} />}
      </AnimatePresence>
    </>
  );
}
