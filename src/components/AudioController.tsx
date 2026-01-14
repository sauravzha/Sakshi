import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useAudio } from "@/contexts/AudioContext";

interface AudioControllerProps {
  isVisible?: boolean; // Made optional to prevent strict type errors if not passed
}

const AudioController = ({ isVisible = true }: AudioControllerProps) => {
  const { isBgMusicPlaying, toggleBgMusic, isSuppressed, bgVolume } = useAudio();
  const [showPrompt, setShowPrompt] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio element
  useEffect(() => {
    audioRef.current = new Audio("/background-music.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5; // Initial volume

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Handle Play/Pause and Volume Fading based on Global State
  useEffect(() => {
    if (!audioRef.current) return;

    if (isBgMusicPlaying && !isSuppressed) {
      // Should play
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => console.log("Audio play failed:", error));
      }

      // Fade In
      const fadeIn = setInterval(() => {
        if (audioRef.current && audioRef.current.volume < 0.5) {
          audioRef.current.volume = Math.min(0.5, audioRef.current.volume + 0.05);
        } else {
          clearInterval(fadeIn);
        }
      }, 100);

      return () => clearInterval(fadeIn);

    } else {
      // Should pause (either user paused OR suppressed)
      if (isSuppressed && isBgMusicPlaying) {
        // Fade out then pause if suppressed
        const fadeOut = setInterval(() => {
          if (audioRef.current && audioRef.current.volume > 0) {
            audioRef.current.volume = Math.max(0, audioRef.current.volume - 0.05);
          } else {
            if (audioRef.current) audioRef.current.pause();
            clearInterval(fadeOut);
          }
        }, 100);
        return () => clearInterval(fadeOut);
      } else {
        // Immediate pause if user stopped it
        audioRef.current.pause();
      }
    }
  }, [isBgMusicPlaying, isSuppressed]);

  // Handle user toggle click
  const handleToggle = () => {
    toggleBgMusic();
    if (!isBgMusicPlaying) {
      setShowPrompt(false);
    }
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Audio toggle button */}
      <motion.button
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full memory-glass flex items-center justify-center group shadow-lg"
        onClick={handleToggle}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isBgMusicPlaying ? "Pause music" : "Play music"}
      >
        <motion.div className="relative">
          {isBgMusicPlaying && !isSuppressed ? (
            // Sound waves animation (playing)
            <div className="flex items-center gap-1">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-wine rounded-full"
                  animate={{
                    height: [6, 16, 6],
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </div>
          ) : (
            // Music note icon (paused)
            <div className="relative flex items-center justify-center">
              <span className="text-xl text-wine">♫</span>
            </div>
          )}
        </motion.div>
      </motion.button>

      {/* Initial prompt */}
      <AnimatePresence>
        {showPrompt && !isBgMusicPlaying && (
          <motion.div
            className="fixed bottom-24 right-6 z-50 bg-white/80 backdrop-blur px-4 py-2 rounded-xl shadow-lg border border-rose-200"
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <p className="text-sm text-wine font-serif font-medium whitespace-nowrap">
              Hey click here to play music 🎵
            </p>
            {/* Arrow pointing down */}
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white/80 border-b border-r border-rose-200 rotate-45 transform" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AudioController;
