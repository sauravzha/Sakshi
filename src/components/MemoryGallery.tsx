import { motion } from "framer-motion";

// 3D Heart Component
const Heart3D = ({ delay = 0 }: { delay?: number }) => (
  <motion.div
    className="absolute"
    initial={{ scale: 0, rotateY: 0 }}
    animate={{
      scale: [0, 1, 1, 1],
      rotateY: [0, 360, 720, 1080],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      repeatDelay: 2
    }}
    style={{ transformStyle: "preserve-3d" }}
  >
    <div className="relative">
      {/* Front face */}
      <motion.div
        className="text-5xl md:text-6xl"
        animate={{
          textShadow: [
            "0 0 20px rgba(255,100,100,0.5)",
            "0 0 40px rgba(255,100,100,0.8)",
            "0 0 20px rgba(255,100,100,0.5)"
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        ❤️
      </motion.div>
    </div>
  </motion.div>
);

// Only 3 photos with 3D hearts for this section
const memories = [
  {
    image: "/memories/memory-10.jpeg",
    caption: "The first time you held my hand...",
  },
  {
    image: "/memories/memory-11.jpeg",
    caption: "Morning conversations that never ended",
  },
  {
    image: "/memories/memory-12.jpeg",
    caption: "Every step, together",
  },
];

const MemoryGallery = () => {
  return (
    <section className="relative py-32 px-6 md:px-12 overflow-hidden">
      {/* Section intro */}
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <p className="text-date text-muted-foreground mb-4">Memories</p>
        <h2 className="text-3xl md:text-5xl font-serif font-light text-foreground mb-6">
          Moments we keep
        </h2>
        <div className="divider-gold w-24 mx-auto" />
      </motion.div>

      {/* Floating text before gallery */}
      <motion.p
        className="text-whisper text-lg md:text-xl text-wine/70 text-center max-w-md mx-auto mb-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        "Somewhere between late nights and silence…<br />
        I fell in love."
      </motion.p>

      {/* Gallery grid with 3D hearts - Only 3 photos */}
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {memories.map((memory, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              style={{ perspective: "1000px" }}
            >
              {/* 3D Heart floating above each photo */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-10">
                <Heart3D delay={index * 0.5} />
              </div>

              {/* Photo Card with 3D effect */}
              <motion.div
                className="relative overflow-hidden rounded-2xl bg-white p-3 shadow-xl"
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.2)"
                }}
                transition={{ duration: 0.4 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Image */}
                <div className="relative overflow-hidden rounded-xl aspect-square">
                  <img
                    src={memory.image}
                    alt={memory.caption}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Caption on hover */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-all duration-500"
                  >
                    <p className="text-white font-serif text-center text-lg">
                      {memory.caption}
                    </p>
                  </motion.div>
                </div>

                {/* Decorative hearts below image */}
                <div className="flex justify-center gap-2 mt-3">
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                    className="text-primary"
                  >
                    ♥
                  </motion.span>
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                    className="text-primary"
                  >
                    ♥
                  </motion.span>
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                    className="text-primary"
                  >
                    ♥
                  </motion.span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating 3D hearts in background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl text-primary/30"
            style={{
              left: `${10 + i * 20}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotateY: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          >
            💕
          </motion.div>
        ))}
      </div>

      {/* Ambient background elements */}
      <motion.div
        className="absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-32 w-64 h-64 rounded-full bg-gold-dust/10 blur-3xl pointer-events-none"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
    </section>
  );
};

export default MemoryGallery;
