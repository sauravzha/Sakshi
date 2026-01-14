import { motion } from "framer-motion";

const verses = [
  {
    text: "I don't love you loudly.",
    delay: 0,
  },
  {
    text: "I love you in the way I wait.",
    delay: 0.3,
  },
  {
    text: "In the way I stay.",
    delay: 0.6,
  },
];

const innerThoughts = [
  "When you're not looking, I memorize your face.",
  "Your silence speaks louder than anyone's words.",
  "Every goodbye feels like holding my breath.",
  "I've learned to find home in your heartbeat.",
];

const InnerVoice = () => {
  return (
    <section className="relative py-32 px-6 md:px-12 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
      </div>

      {/* Section header */}
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <p className="text-date text-muted-foreground mb-4">Her Heart Speaks</p>
        <motion.div
          className="w-8 h-8 mx-auto rounded-full border border-secondary/30 flex items-center justify-center mb-8"
          animate={{
            scale: [1, 1.1, 1],
            borderColor: ["hsl(10 25% 75% / 0.3)", "hsl(10 25% 75% / 0.5)", "hsl(10 25% 75% / 0.3)"],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <span className="text-secondary/60 font-serif italic text-sm">S</span>
        </motion.div>
      </motion.div>

      {/* Main verse */}
      <div className="max-w-2xl mx-auto text-center mb-24">
        {verses.map((verse, index) => (
          <motion.p
            key={index}
            className="text-2xl md:text-4xl font-serif font-light text-ivory leading-relaxed mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 1,
              delay: verse.delay,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            {verse.text}
          </motion.p>
        ))}
      </div>

      {/* Decorative divider */}
      <motion.div
        className="flex items-center justify-center gap-4 mb-24"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      >
        <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-dust/30" />
        <motion.div
          className="w-2 h-2 rounded-full bg-gold-dust/40"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-dust/30" />
      </motion.div>

      {/* Inner thoughts - scattered layout */}
      <div className="max-w-4xl mx-auto relative">
        {innerThoughts.map((thought, index) => {
          const positions = [
            { align: "text-left", marginLeft: "ml-0 md:ml-8" },
            { align: "text-right", marginLeft: "mr-0 md:mr-12" },
            { align: "text-center", marginLeft: "mx-auto" },
            { align: "text-left", marginLeft: "ml-0 md:ml-24" },
          ];
          const pos = positions[index % positions.length];

          return (
            <motion.div
              key={index}
              className={`mb-16 ${pos.marginLeft} max-w-md ${pos.align === "text-right" ? "ml-auto" : pos.align === "text-center" ? "mx-auto" : ""}`}
              initial={{ opacity: 0, x: pos.align === "text-left" ? -20 : pos.align === "text-right" ? 20 : 0 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 1,
                delay: index * 0.2,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <p className={`text-whisper text-lg md:text-xl text-ivory/60 ${pos.align}`}>
                "{thought}"
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Ambient glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 12, repeat: Infinity }}
      />
    </section>
  );
};

export default InnerVoice;
