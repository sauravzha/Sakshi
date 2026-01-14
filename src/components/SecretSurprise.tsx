import { useAudio } from "@/contexts/AudioContext";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useState, useEffect, useRef } from "react";

interface SecretSurpriseProps {
  isRevealed: boolean;
}

const SecretSurprise = ({ isRevealed }: SecretSurpriseProps) => {
  const [showSecret, setShowSecret] = useState(false);
  const [phase, setPhase] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { setSuppressed } = useAudio();
  const [hasInteracted, setHasInteracted] = useState(false);

  // Ref for visibility tracking
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { amount: 0.2 });

  // Initialize audio
  useEffect(() => {
    audioRef.current = new Audio("/secret-song.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0;

    const unlockAudio = () => {
      setHasInteracted(true);
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("scroll", unlockAudio);
    };
    window.addEventListener("click", unlockAudio);
    window.addEventListener("scroll", unlockAudio);

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("scroll", unlockAudio);
    };
  }, []);

  useEffect(() => {
    if (isRevealed && !showSecret) {
      const timer = setTimeout(() => setShowSecret(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [isRevealed, showSecret]);

  // Handle Audio Playback based on reveal state AND visibility
  useEffect(() => {
    if (!audioRef.current) return;

    // Only play if revealed AND visible
    if (isRevealed && isInView) {
      setSuppressed(true); // Stop main background music

      // Try to play immediately (user has interacted to get here)
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) playPromise.catch(e => console.log("Audio play failed:", e));

      // Fade In
      const fadeIn = setInterval(() => {
        if (audioRef.current && audioRef.current.volume < 0.6) {
          audioRef.current.volume = Math.min(0.6, audioRef.current.volume + 0.05);
        } else {
          clearInterval(fadeIn);
        }
      }, 200);
      return () => clearInterval(fadeIn);
    } else {
      if (!isInView) {
        setSuppressed(false); // Resume main music if we leave this section
      }

      // Fade Out
      const fadeOut = setInterval(() => {
        if (audioRef.current && audioRef.current.volume > 0.05) {
          audioRef.current.volume -= 0.05;
        } else {
          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.volume = 0;
          }
          clearInterval(fadeOut);
        }
      }, 200);
      return () => clearInterval(fadeOut);
    }
  }, [isRevealed, isInView, hasInteracted, setSuppressed]);


  const handleReveal = () => {
    setPhase(1);
    setTimeout(() => setPhase(2), 2000);
    setTimeout(() => setPhase(3), 4000);
    setTimeout(() => setPhase(4), 6000);
  };

  if (!isRevealed) return null;

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center py-32 px-6 overflow-hidden">
      {/* Floating audio indicator */}
      <motion.div
        className={`fixed bottom-8 left-8 z-50 bg-white/90 backdrop-blur rounded-full px-4 py-2 shadow-lg flex items-center gap-3 transition-opacity duration-500 opacity-100`}
        initial={{ y: 20 }}
        animate={{ y: 0 }}
      >
        <div className="flex items-center gap-1 h-4">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="w-1 bg-wine rounded-full"
              animate={{ height: ["20%", "100%", "20%"] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
            />
          ))}
        </div>
        <span className="text-xs font-serif text-wine tracking-widest uppercase">
          Now Playing: Secret Song
        </span>
      </motion.div>

      {/* Romantic background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: phase >= 2
              ? "radial-gradient(ellipse at center, hsl(350 50% 90% / 0.5) 0%, transparent 70%)"
              : "transparent",
          }}
          transition={{ duration: 2 }}
        />

        {/* Floating hearts when fully revealed */}
        {phase >= 3 && (
          <>
            {[...Array(25)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-primary/25"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  fontSize: `${12 + Math.random() * 16}px`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 0.6, 0],
                  scale: [0.5, 1.2, 0.5],
                  y: [0, -60, -120],
                }}
                transition={{
                  duration: 4 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              >
                ♡
              </motion.div>
            ))}
          </>
        )}
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          {/* Initial reveal button */}
          {showSecret && phase === 0 && (
            <motion.div
              key="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <motion.p
                className="text-whisper text-foreground/50 text-lg"
                animate={{ opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                You've seen our story...
              </motion.p>

              <motion.button
                onClick={handleReveal}
                className="relative px-8 py-4 rounded-full memory-glass group overflow-hidden border border-primary/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 shimmer-gold opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                <span className="relative text-primary font-serif text-lg flex items-center gap-2">
                  <span>♡</span> Reveal a Secret <span>♡</span>
                </span>
              </motion.button>
            </motion.div>
          )}

          {/* Phase 1: Building anticipation */}
          {phase === 1 && (
            <motion.div
              key="phase1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <motion.p
                className="text-2xl md:text-4xl font-serif text-foreground/60"
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                There's something I've been meaning to tell you...
              </motion.p>
            </motion.div>
          )}

          {/* Phase 2: The confession */}
          {phase === 2 && (
            <motion.div
              key="phase2"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="space-y-6"
            >
              <p className="text-xl md:text-2xl font-serif text-foreground/70">
                Every moment with you
              </p>
              <p className="text-2xl md:text-4xl font-serif text-primary">
                feels like a promise
              </p>
              <p className="text-xl md:text-2xl font-serif text-foreground/70">
                I intend to keep
              </p>
            </motion.div>
          )}

          {/* Phase 3: The promise */}
          {phase === 3 && (
            <motion.div
              key="phase3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="space-y-8"
            >
              <motion.h2
                className="text-3xl md:text-5xl lg:text-6xl font-serif font-light text-foreground leading-tight"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                I want forever<br />
                <span className="text-primary">with you</span>
              </motion.h2>
            </motion.div>
          )}

          {/* Phase 4: The final secret */}
          {phase >= 4 && (
            <motion.div
              key="phase4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
              className="space-y-12"
            >
              {/* Ring icon */}
              <motion.div
                className="mx-auto"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <div className="w-28 h-28 mx-auto rounded-full border-2 border-gold-dust/50 flex items-center justify-center bg-white/60 backdrop-blur-sm shadow-lg">
                  <motion.span
                    className="text-5xl"
                    animate={{
                      scale: [1, 1.15, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    💍
                  </motion.span>
                </div>
              </motion.div>

              {/* The secret message */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1.5 }}
              >
                <h2 className="text-3xl md:text-5xl font-serif text-foreground">
                  Someday Soon...
                </h2>
                <p className="text-xl md:text-2xl font-serif italic text-primary">
                  I'm going to ask you a question
                </p>
                <p className="text-lg md:text-xl text-foreground/60 font-serif">
                  And I already know my heart's answer
                </p>
              </motion.div>

              {/* Signature */}
              <motion.div
                className="pt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1.5 }}
              >
                <div className="divider-gold w-32 mx-auto mb-6" />
                <p className="text-date text-primary/60">
                  Until that day,<br />
                  every moment is a step closer to forever
                </p>
                <div className="flex items-center justify-center gap-3 mt-6">
                  <span className="text-xl font-serif text-primary">A</span>
                  <motion.span
                    className="text-primary/60 text-lg"
                    animate={{
                      opacity: [0.4, 1, 0.4],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    ♡
                  </motion.span>
                  <span className="text-xl font-serif text-primary">S</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SecretSurprise;
