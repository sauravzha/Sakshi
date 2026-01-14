import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// 3D Animated Symbol Component
const Floating3DSymbol = ({ symbol, delay }: { symbol: string, delay: number }) => (
  <motion.div
    className="inline-block ml-3 text-2xl md:text-3xl"
    initial={{ rotateY: 0, rotateZ: 0 }}
    animate={{
      rotateY: [0, 180, 360],
      rotateZ: [0, 5, -5, 0],
      scale: [1, 1.1, 1],
    }}
    transition={{
      duration: 3,
      delay: delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
    style={{ transformStyle: "preserve-3d" }}
  >
    <span className="block drop-shadow-lg filter">{symbol}</span>
  </motion.div>
);

const floatingTexts = [
  { text: "That first glance...", x: "10%", delay: 0, symbol: "✨" },
  { text: "The way you laughed", x: "60%", delay: 0.3, symbol: "💖" },
  { text: "Late night calls", x: "25%", delay: 0.6, symbol: "🌙" },
  { text: "Your warmth in winter", x: "70%", delay: 0.9, symbol: "🔥" },
  { text: "Dancing in the rain", x: "15%", delay: 1.2, symbol: "☔" },
  { text: "The songs we shared", x: "55%", delay: 1.5, symbol: "🎶" },
];

const MemoryFlow = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/10 text-xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            ♥
          </motion.div>
        ))}
      </div>

      {/* Section intro */}
      <motion.div
        className="text-center mb-24 px-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <p className="text-date text-muted-foreground mb-4">The Journey</p>
        <h2 className="text-3xl md:text-5xl font-serif font-light text-foreground">
          How it all began...
        </h2>
      </motion.div>

      {/* Floating memory texts */}
      <div className="relative h-[60vh] md:h-[80vh]">
        {floatingTexts.map((item, index) => {
          const yOffset = useTransform(
            scrollYProgress,
            [0, 1],
            [100 + index * 20, -100 - index * 20]
          );

          return (
            <motion.div
              key={index}
              className="absolute"
              style={{
                left: item.x,
                top: `${15 + index * 12}%`,
                y: yOffset,
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: item.delay }}
            >
              <motion.div
                className="flex items-center gap-2 group cursor-default"
                whileHover={{ scale: 1.05 }}
              >
                <div className="relative">
                  {/* Glassmorphism card for text */}
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-full -m-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <p className="relative text-whisper text-lg md:text-2xl text-wine/60 group-hover:text-wine/90 transition-colors duration-700 whitespace-nowrap">
                    {item.text}
                  </p>
                </div>

                {/* 3D Symbol */}
                <Floating3DSymbol symbol={item.symbol} delay={index * 0.2} />
              </motion.div>
            </motion.div>
          );
        })}

        {/* Central focus text with 3D Rose */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5 }}
        >
          {/* Rotating 3D Rose */}
          <motion.div
            className="text-6xl mb-6 inline-block"
            animate={{
              rotateY: [0, 360],
              rotateZ: [-5, 5, -5]
            }}
            transition={{
              rotateY: { duration: 8, repeat: Infinity, ease: "linear" },
              rotateZ: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
            style={{ transformStyle: "preserve-3d" }}
          >
            🌹
          </motion.div>

          <motion.p
            className="text-2xl md:text-4xl font-serif text-foreground leading-relaxed drop-shadow-lg"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            And then there was<br />
            <span className="text-wine italic font-medium">you</span>
          </motion.p>
        </motion.div>

        {/* Ambient lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,50 Q25,30 50,50 T100,50"
            fill="none"
            stroke="url(#goldGradient)"
            strokeWidth="0.5"
            className="opacity-20"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="hsl(350 55% 40% / 0.5)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Bottom divider */}
      <motion.div
        className="divider-gold w-48 mx-auto mt-16"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      />
    </section>
  );
};

export default MemoryFlow;
