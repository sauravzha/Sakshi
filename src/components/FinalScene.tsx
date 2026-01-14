import { motion } from "framer-motion";

const FinalScene = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center py-32 px-6 overflow-hidden">
      {/* Romantic ambient background */}
      <div className="absolute inset-0">
        {/* Soft radial gradient */}
        <div className="absolute inset-0 bg-gradient-radial from-rose-soft/40 via-transparent to-transparent" />
        
        {/* Floating hearts */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/15"
            style={{
              left: `${15 + Math.random() * 70}%`,
              top: `${20 + Math.random() * 60}%`,
              fontSize: `${10 + Math.random() * 14}px`,
            }}
            animate={{
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.3, 1],
              y: [0, -15, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          >
            ♡
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Opening line */}
        <motion.p
          className="text-lg md:text-xl font-serif font-light text-foreground/60 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          If I had to choose again,
        </motion.p>

        {/* Main statement */}
        <motion.h2
          className="text-3xl md:text-5xl lg:text-6xl font-serif font-light text-foreground leading-tight mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          I would still choose <span className="text-primary">you</span>.
        </motion.h2>

        {/* Promise */}
        <motion.p
          className="text-xl md:text-2xl font-serif italic text-primary/80 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.6 }}
        >
          Every lifetime.
        </motion.p>

        {/* Decorative line */}
        <motion.div
          className="divider-gold w-32 mx-auto mb-12"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.9 }}
        />

        {/* Names merging */}
        <motion.div
          className="flex items-center justify-center gap-3"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <span className="text-2xl md:text-3xl font-serif text-primary">A</span>
          <motion.span
            className="text-xl md:text-2xl font-serif text-gold-dust"
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ♡
          </motion.span>
          <span className="text-2xl md:text-3xl font-serif text-primary">S</span>
        </motion.div>

        {/* Date */}
        <motion.p
          className="mt-8 text-date text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 1.5 }}
        >
          Two Years • 31 January
        </motion.p>

        {/* Heart pulse effect */}
        <motion.div
          className="mt-16 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2 }}
        >
          <motion.div
            className="relative text-2xl text-primary/50"
            animate={{
              scale: [1, 1.2, 1, 1.2, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ♡
            <motion.div
              className="absolute inset-0 text-2xl text-primary/20"
              animate={{
                scale: [1, 2],
                opacity: [0.5, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeOut",
              }}
            >
              ♡
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalScene;
