import { motion } from "framer-motion";
import { useState } from "react";

interface LoveLetter {
  title: string;
  content: string[];
  signature: string;
}

const loveLetters: LoveLetter[] = [
  {
    title: "To the One Who Stayed",
    content: [
      "I don't love you loudly.",
      "I love you in the way I wait.",
      "In the way I stay.",
      "In the way my heart knows your name before I even speak it.",
    ],
    signature: "— S",
  },
  {
    title: "When You're Not Looking",
    content: [
      "When you're not looking, I memorize your face.",
      "The way your eyes crinkle when you laugh.",
      "The way silence with you feels like the warmest conversation.",
      "Every goodbye feels like holding my breath until I see you again.",
    ],
    signature: "— S",
  },
  {
    title: "My Home",
    content: [
      "I've learned to find home in your heartbeat.",
      "In the spaces between your words.",
      "In the way you hold my hand a little tighter when you're scared.",
      "You are my favorite place to be.",
    ],
    signature: "— S",
  },
  {
    title: "The Quiet Love",
    content: [
      "People ask me why I love you.",
      "I don't have an answer that fits in words.",
      "It's in the way you make ordinary days feel like poetry.",
      "It's in the way you see me — really see me.",
    ],
    signature: "— S",
  },
  {
    title: "A Promise",
    content: [
      "I promise to love you on the hard days.",
      "When the world is loud and we are tired.",
      "I promise to choose you again and again.",
      "Because loving you is the easiest thing I've ever done.",
    ],
    signature: "— Forever yours, S",
  },
];

const LoveLetters = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section className="relative py-32 px-6 md:px-12 overflow-hidden">
      {/* Section header */}
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <p className="text-date text-muted-foreground mb-4">From Her Heart</p>
        <h2 className="text-3xl md:text-5xl font-serif font-light text-ivory mb-6">
          Love Letters
        </h2>
        <div className="divider-gold w-24 mx-auto" />
      </motion.div>

      {/* Letters grid */}
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {loveLetters.map((letter, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <motion.div
                className={`memory-glass rounded-xl p-8 cursor-pointer transition-all duration-500 ${
                  expandedIndex === index ? "ring-1 ring-gold-dust/30" : ""
                }`}
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
                whileHover={{ scale: 1.02 }}
                layout
              >
                {/* Letter title */}
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-xl md:text-2xl font-serif text-secondary">
                    {letter.title}
                  </h3>
                  <motion.div
                    className="w-8 h-8 rounded-full border border-ivory/20 flex items-center justify-center"
                    animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-ivory/60 text-sm">↓</span>
                  </motion.div>
                </div>

                {/* Letter content */}
                <motion.div
                  className="overflow-hidden"
                  initial={false}
                  animate={{
                    height: expandedIndex === index ? "auto" : "4.5rem",
                    opacity: expandedIndex === index ? 1 : 0.7,
                  }}
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  {letter.content.map((line, lineIndex) => (
                    <motion.p
                      key={lineIndex}
                      className="text-whisper text-ivory/80 mb-3 last:mb-0"
                      initial={{ opacity: 0 }}
                      animate={{
                        opacity: expandedIndex === index ? 1 : lineIndex === 0 ? 0.8 : 0.4,
                      }}
                      transition={{ duration: 0.4, delay: lineIndex * 0.1 }}
                    >
                      "{line}"
                    </motion.p>
                  ))}
                </motion.div>

                {/* Signature */}
                <motion.p
                  className="text-right text-sm text-gold-dust/70 font-serif italic mt-6"
                  animate={{
                    opacity: expandedIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {letter.signature}
                </motion.p>

                {/* Decorative corner */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-gold-dust/10 rounded-tr-lg" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-gold-dust/10 rounded-bl-lg" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating quote */}
      <motion.div
        className="text-center mt-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      >
        <p className="text-whisper text-lg md:text-xl text-ivory/40 max-w-lg mx-auto">
          "These words were never meant to be shared.<br />
          But you deserve to know how deeply you are loved."
        </p>
      </motion.div>
    </section>
  );
};

export default LoveLetters;
