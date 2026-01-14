import { useAudio } from "@/contexts/AudioContext";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useState, useRef, useEffect } from "react";

interface AlbumPhoto {
  image: string;
  title: string;
  date: string;
  description: string;
}

// Use user's photos from the memories folder
const albumPhotos: AlbumPhoto[] = [
  {
    image: "/memories/memory-1.jpeg",
    title: "First Meeting",
    date: "January 2024",
    description: "Two strangers about to become everything to each other.",
  },
  {
    image: "/memories/memory-2.jpeg",
    title: "First Date",
    date: "February 2024",
    description: "Candlelight, nervous laughter, and the beginning of forever.",
  },
  {
    image: "/memories/memory-3.jpeg",
    title: "First Touch",
    date: "February 2024",
    description: "The moment hands found home.",
  },
  {
    image: "/memories/memory-4.jpeg",
    title: "Under the Stars",
    date: "March 2024",
    description: "We found infinity in each other's eyes.",
  },
  {
    image: "/memories/memory-5.jpeg",
    title: "Adventure Together",
    date: "April 2024",
    description: "Every road led us closer.",
  },
  {
    image: "/memories/memory-6.jpeg",
    title: "Evening Walks",
    date: "May 2024",
    description: "Footsteps in sync, hearts in harmony.",
  },
  {
    image: "/memories/memory-7.jpeg",
    title: "Dancing in the Dark",
    date: "July 2024",
    description: "No music needed when you're in my arms.",
  },
  {
    image: "/memories/memory-8.jpeg",
    title: "Golden Hours",
    date: "September 2024",
    description: "Sunsets painted just for us.",
  },
  {
    image: "/memories/memory-9.jpeg",
    title: "Celebration of Us",
    date: "January 2025",
    description: "One year of choosing each other.",
  },
];

const LoveAlbum = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<AlbumPhoto | null>(null);
  const containerRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isInView = useInView(containerRef, { amount: 0.1 });
  const { setSuppressed } = useAudio();
  // removed local hasInteracted, relying on page-level state or simple play catch

  // Initialize audio
  useEffect(() => {
    // Force reload audio object to ensure clean state
    audioRef.current = new Audio("/ishq_hai.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0;
    audioRef.current.preload = "auto";

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Handle Audio Playback
  useEffect(() => {
    if (!audioRef.current) return;

    if (isInView) {
      setSuppressed(true);

      // Try play with aggressive error logging
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => {
          // Auto-play might be blocked if ANY interaction hasn't happened on page yet
          // But usually user has scrolled here so it should work.
          console.warn("LoveAlbum audio blocked:", e);
        });
      }

      const fadeIn = setInterval(() => {
        if (audioRef.current && audioRef.current.volume < 0.6) {
          audioRef.current.volume = Math.min(0.6, audioRef.current.volume + 0.05);
        } else {
          clearInterval(fadeIn);
        }
      }, 200);
      return () => clearInterval(fadeIn);

    } else {
      // If we leave, release suppression only if we're not visible
      // This simple toggle logic is standard across our sections
      setSuppressed(false);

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
  }, [isInView, setSuppressed]);

  return (
    <section ref={containerRef} className="relative py-32 px-6 md:px-12 overflow-hidden">
      {/* Floating audio indicator */}
      <motion.div
        className={`fixed bottom-8 left-8 z-50 bg-white/90 backdrop-blur rounded-full px-4 py-2 shadow-lg flex items-center gap-3 transition-opacity duration-500 ${isInView ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        initial={{ y: 20 }}
        animate={{ y: isInView ? 0 : 20 }}
      >
        <div className="flex items-center gap-1 h-4">
          {[1, 2, 3, 4].map(i => (
            <motion.div
              key={i}
              className="w-1 bg-wine rounded-full"
              animate={{ height: ["20%", "100%", "20%"] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
            />
          ))}
        </div>
        <span className="text-xs font-serif text-wine tracking-widest uppercase">Now Playing: Ishq Hai</span>
      </motion.div>
      {/* Section header */}
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <p className="text-date text-muted-foreground mb-4">Our Story in Frames</p>
        <h2 className="text-3xl md:text-5xl font-serif font-light text-foreground mb-6">
          The Love Album
        </h2>
        <div className="divider-gold w-24 mx-auto" />
      </motion.div>

      {/* Album grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {albumPhotos.map((photo, index) => (
            <motion.div
              key={index}
              className="relative group cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              onClick={() => setSelectedPhoto(photo)}
            >
              {/* Photo container */}
              <motion.div
                className="relative aspect-square overflow-hidden rounded-lg memory-glass"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
              >
                {/* Image */}
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-110 group-hover:saturate-110"
                  loading="lazy"
                />

                {/* Overlay on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Title on hover */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0"
                >
                  <p className="text-date text-gold-dust mb-1">{photo.date}</p>
                  <h4 className="text-sm md:text-base font-serif text-white">
                    {photo.title}
                  </h4>
                </motion.div>

                {/* Corner accents */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-white/20 rounded-tl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-white/20 rounded-br opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="relative rounded-xl overflow-hidden">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-auto max-h-[70vh] object-contain"
                />

                {/* Vignette */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-radial from-transparent via-transparent to-black/30" />
              </div>

              {/* Caption */}
              <motion.div
                className="text-center mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-date text-gold-dust mb-2">
                  {selectedPhoto.date}
                </p>
                <h3 className="text-2xl md:text-3xl font-serif text-white mb-3">
                  {selectedPhoto.title}
                </h3>
                <p className="text-whisper text-white/70">
                  {selectedPhoto.description}
                </p>
              </motion.div>

              {/* Close button */}
              <motion.button
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center"
                onClick={() => setSelectedPhoto(null)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-white">✕</span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ambient elements */}
      <motion.div
        className="absolute top-1/4 -right-32 w-64 h-64 rounded-full bg-gold-dust/5 blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 12, repeat: Infinity }}
      />
    </section>
  );
};

export default LoveAlbum;
