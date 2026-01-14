import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Premium Hero Section with Side Photos
 * 
 * Layout: Left Photo | Center Photo (Main) | Right Photo
 * Text positioned below the main image
 */

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen w-full overflow-hidden flex flex-col bg-[hsl(350,40%,94%)]"
    >
      {/* Photos Container - Three photos layout */}
      <motion.div
        className="flex-1 flex items-center justify-center px-4 md:px-8 pt-16 pb-8"
        style={{ y }}
      >
        <div className="flex items-center justify-center gap-3 md:gap-6 max-w-6xl w-full">

          {/* Left Photo - Tilted */}
          <motion.div
            className="hidden md:block flex-shrink-0"
            initial={{ opacity: 0, x: -50, rotate: -8 }}
            animate={{ opacity: 1, x: 0, rotate: -6 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="relative">
              <div className="bg-white p-2 rounded-lg shadow-2xl transform hover:rotate-0 transition-transform duration-500">
                <img
                  src="/memories/memory-2.jpeg"
                  alt="Our Memory"
                  className="w-36 lg:w-48 h-44 lg:h-56 object-cover object-top rounded"
                />
              </div>
              {/* Decorative heart */}
              <motion.div
                className="absolute -bottom-2 -right-2 text-2xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                💕
              </motion.div>
            </div>
          </motion.div>

          {/* Center Photo - Main Hero */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.1 }}
          >
            <div className="relative">
              <div className="bg-white p-3 md:p-4 rounded-xl shadow-2xl">
                <img
                  src="/hero-image.jpeg"
                  alt="Ayush & Sakshi - Our Love Story"
                  className="w-64 sm:w-80 md:w-96 lg:w-[420px] h-72 sm:h-80 md:h-96 lg:h-[480px] object-cover object-top rounded-lg"
                />
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 -z-10 bg-primary/20 blur-3xl rounded-full transform scale-90" />
            </div>
          </motion.div>

          {/* Right Photo - Tilted opposite */}
          <motion.div
            className="hidden md:block flex-shrink-0"
            initial={{ opacity: 0, x: 50, rotate: 8 }}
            animate={{ opacity: 1, x: 0, rotate: 6 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="relative">
              <div className="bg-white p-2 rounded-lg shadow-2xl transform hover:rotate-0 transition-transform duration-500">
                <img
                  src="/memories/memory-3.jpeg"
                  alt="Our Memory"
                  className="w-36 lg:w-48 h-44 lg:h-56 object-cover object-top rounded"
                />
              </div>
              {/* Decorative heart */}
              <motion.div
                className="absolute -bottom-2 -left-2 text-2xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                💕
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Text Content - Below photos */}
      <motion.div
        className="text-center px-6 pb-24"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          {/* Small label */}
          <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-wine/60 mb-3 font-sans font-light">
            A Love Story
          </p>

          {/* Names - Smaller and elegant */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-foreground mb-2 tracking-wide">
            Ayush <span className="text-wine">&</span> Sakshi
          </h1>

          {/* Tagline */}
          <p className="text-base md:text-lg font-serif italic text-wine/70">
            Two Years, One Soul
          </p>

          {/* Decorative line */}
          <motion.div
            className="w-20 h-px bg-gradient-to-r from-transparent via-gold-dust to-transparent mx-auto mt-4"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          />
        </motion.div>
      </motion.div>

      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/15"
            style={{
              left: `${10 + i * 12}%`,
              bottom: "-20px",
              fontSize: `${14 + (i % 3) * 3}px`,
            }}
            animate={{
              y: [0, -window.innerHeight - 40],
              opacity: [0, 0.5, 0.5, 0],
            }}
            transition={{
              duration: 14 + i * 1.5,
              repeat: Infinity,
              delay: i * 1.8,
              ease: "linear",
            }}
          >
            ♡
          </motion.div>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-[10px] text-wine/50 tracking-[0.2em] uppercase font-light">
            Scroll
          </span>
          <div className="w-px h-6 bg-gradient-to-b from-wine/40 to-transparent" />
        </motion.div>
      </motion.div>

      {/* Soft vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_50%,hsla(350,40%,92%,0.5)_100%)]"
      />
    </section>
  );
};

export default HeroSection;
