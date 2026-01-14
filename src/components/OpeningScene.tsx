import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface OpeningSceneProps {
  onComplete: () => void;
}

const OpeningScene = ({ onComplete }: OpeningSceneProps) => {
  const [phase, setPhase] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  const line1 = "Two years ago,";
  const line2 = "love found its way.";

  useEffect(() => {
    if (hasInteracted) {
      const timer1 = setTimeout(() => setPhase(1), 500);
      const timer2 = setTimeout(() => setPhase(2), 2500);
      const timer3 = setTimeout(() => setPhase(3), 4500);
      const timer4 = setTimeout(() => setPhase(4), 6500);
      const timer5 = setTimeout(() => onComplete(), 8500);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
        clearTimeout(timer5);
      };
    }
  }, [hasInteracted, onComplete]);

  const handleInteraction = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center cursor-pointer overflow-hidden"
      style={{
        background: "linear-gradient(135deg, hsl(350 45% 92%) 0%, hsl(30 50% 95%) 50%, hsl(350 40% 90%) 100%)",
      }}
      onClick={handleInteraction}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    >
      {/* Floating petals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${100 + Math.random() * 20}%`,
              fontSize: `${12 + Math.random() * 16}px`,
            }}
            animate={{
              y: [0, -window.innerHeight - 100],
              x: [0, (Math.random() - 0.5) * 100],
              rotate: [0, 360],
              opacity: [0, 0.6, 0.6, 0],
            }}
            transition={{
              duration: 12 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          >
            ❀
          </motion.div>
        ))}
      </div>

      {/* Subtle ambient particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-gold-dust/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-8">
        <AnimatePresence mode="wait">
          {!hasInteracted && (
            <motion.div
              key="prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <motion.div
                className="w-16 h-16 mx-auto rounded-full border-2 border-primary/30 flex items-center justify-center bg-white/50 backdrop-blur-sm"
                animate={{
                  scale: [1, 1.1, 1],
                  borderColor: ["hsl(350 60% 45% / 0.3)", "hsl(350 60% 45% / 0.5)", "hsl(350 60% 45% / 0.3)"],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.span
                  className="text-2xl"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  ♡
                </motion.span>
              </motion.div>
              <p className="text-primary/60 text-sm font-sans tracking-widest uppercase">
                Touch to begin
              </p>
            </motion.div>
          )}

          {hasInteracted && phase >= 1 && (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Line 1 */}
              <div className="overflow-hidden">
                <motion.p
                  className="text-2xl md:text-4xl font-serif font-light text-foreground/70 tracking-wide"
                  initial={{ y: 40, opacity: 0 }}
                  animate={phase >= 1 ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  {line1}
                </motion.p>
              </div>

              {/* Line 2 */}
              <div className="overflow-hidden">
                <motion.p
                  className="text-2xl md:text-4xl font-serif font-light text-foreground tracking-wide"
                  initial={{ y: 40, opacity: 0 }}
                  animate={phase >= 2 ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  {line2}
                </motion.p>
              </div>

              {/* Names */}
              {phase >= 3 && (
                <motion.div
                  className="pt-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.5 }}
                >
                  <div className="flex items-center justify-center gap-4 md:gap-6">
                    <motion.span
                      className="text-3xl md:text-5xl font-serif font-light text-primary"
                      initial={{ x: -30, opacity: 0 }}
                      animate={phase >= 3 ? { x: 0, opacity: 1 } : {}}
                      transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                      Ayush
                    </motion.span>
                    <motion.span
                      className="text-xl md:text-3xl font-serif text-gold-dust"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={phase >= 3 ? { scale: 1, opacity: 1 } : {}}
                      transition={{ duration: 0.8, delay: 0.6 }}
                    >
                      &
                    </motion.span>
                    <motion.span
                      className="text-3xl md:text-5xl font-serif font-light text-primary"
                      initial={{ x: 30, opacity: 0 }}
                      animate={phase >= 3 ? { x: 0, opacity: 1 } : {}}
                      transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                      Sakshi
                    </motion.span>
                  </div>

                  {/* Date */}
                  <motion.p
                    className="mt-6 text-date text-muted-foreground"
                    initial={{ opacity: 0 }}
                    animate={phase >= 4 ? { opacity: 1 } : {}}
                    transition={{ duration: 1.5 }}
                  >
                    31 January
                  </motion.p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Soft vignette */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-radial from-transparent via-transparent to-rose-soft/30" />
    </motion.div>
  );
};

export default OpeningScene;
