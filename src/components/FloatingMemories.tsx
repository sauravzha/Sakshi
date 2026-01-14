import { motion, useInView } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { useAudio } from "@/contexts/AudioContext";

// Beautiful love quotes for when photos are clicked
const loveQuotes = [
    "In your eyes, I found my home.",
    "Every moment with you is a treasure.",
    "You are my today and all of my tomorrows.",
    "Your love is the light that guides my soul.",
    "With you, forever feels like just the beginning.",
    "You're the reason I believe in love.",
    "My heart beats your name.",
    "In a sea of people, my eyes will always search for you.",
    "You are my favorite hello and hardest goodbye.",
    "Loving you is like breathing — I can't stop.",
    "You're the missing piece I never knew I needed.",
    "Every love story is beautiful, but ours is my favorite.",
    "You make ordinary moments feel extraordinary.",
    "My soul recognized you before my eyes did.",
    "You're the dream I never want to wake from.",
];

// Use 12 photos for floating section
const floatingPhotos = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    src: `/memories/memory-${i + 1}.jpeg`,
    quote: loveQuotes[i % loveQuotes.length],
}));

const FloatingMemories = () => {
    const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
    const [currentQuote, setCurrentQuote] = useState("");

    // Audio Logic
    const containerRef = useRef<HTMLElement>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const isInView = useInView(containerRef, { amount: 0.1 }); // Trigger when 10% visible to start music early
    const { setSuppressed } = useAudio();
    const [hasInteracted, setHasInteracted] = useState(false);

    // Initialize audio
    useEffect(() => {
        audioRef.current = new Audio("/floating-love-song.mp3");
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

    // Handle Audio Playback
    useEffect(() => {
        if (!audioRef.current) return;

        if (isInView) {
            setSuppressed(true); // Stop main background music

            if (hasInteracted) {
                const playPromise = audioRef.current.play();
                if (playPromise !== undefined) playPromise.catch(e => console.log(e));

                // Fade In
                const fadeIn = setInterval(() => {
                    if (audioRef.current && audioRef.current.volume < 0.6) {
                        audioRef.current.volume = Math.min(0.6, audioRef.current.volume + 0.05);
                    } else {
                        clearInterval(fadeIn);
                    }
                }, 200);
                return () => clearInterval(fadeIn);
            }
        } else {
            setSuppressed(false); // Resume main music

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
    }, [isInView, hasInteracted, setSuppressed]);

    const handlePhotoClick = (id: number, quote: string) => {
        setSelectedPhoto(id);
        setCurrentQuote(quote);
    };

    const closeModal = () => {
        setSelectedPhoto(null);
        setCurrentQuote("");
    };

    return (
        <section ref={containerRef} className="relative py-24 overflow-hidden min-h-screen">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-rose-blush/30 via-cream to-background" />

            {/* Floating Audio Indicator */}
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
                <span className="text-xs font-serif text-wine tracking-widest uppercase">Now Playing: Shayad</span>
            </motion.div>

            {/* Section header */}
            <motion.div
                className="relative z-10 text-center mb-16 px-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <p className="text-date text-primary/60 mb-4">Floating in Love</p>
                <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-4">
                    Our Memories
                </h2>
                <p className="text-lg font-serif italic text-wine/70">
                    Click any photo to reveal a message from my heart
                </p>
                <div className="divider-gold w-32 mx-auto mt-8" />
            </motion.div>

            {/* Floating photos container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-[600px]">
                {floatingPhotos.map((photo, index) => {
                    // Calculate random but consistent positions
                    const row = Math.floor(index / 4);
                    const col = index % 4;
                    const baseX = col * 25 + 5;
                    const baseY = row * 33 + 5;
                    const offsetX = (index * 7) % 10;
                    const offsetY = (index * 5) % 8;

                    return (
                        <motion.div
                            key={photo.id}
                            className="absolute cursor-pointer group"
                            style={{
                                left: `${baseX + offsetX}%`,
                                top: `${baseY + offsetY}%`,
                                zIndex: index,
                            }}
                            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                            whileInView={{
                                opacity: 1,
                                scale: 1,
                                rotate: (index % 2 === 0 ? 1 : -1) * (3 + (index % 5))
                            }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.1,
                                type: "spring",
                                stiffness: 100
                            }}
                            whileHover={{
                                scale: 1.15,
                                rotate: 0,
                                zIndex: 50,
                                transition: { duration: 0.3 }
                            }}
                            animate={{
                                y: [0, -15, 0, 10, 0],
                                x: [0, 5, 0, -5, 0],
                            }}
                            onClick={() => handlePhotoClick(photo.id, photo.quote)}
                        >
                            {/* Photo with polaroid effect */}
                            <div className="bg-white p-2 pb-8 rounded shadow-xl transform transition-shadow duration-300 group-hover:shadow-2xl">
                                <img
                                    src={photo.src}
                                    alt={`Memory ${photo.id}`}
                                    className="w-32 h-32 md:w-40 md:h-40 object-cover object-top rounded-sm"
                                    loading="lazy"
                                />
                                {/* Small heart indicator */}
                                <motion.div
                                    className="absolute bottom-2 left-1/2 -translate-x-1/2 text-primary/60"
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                    ♡
                                </motion.div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Quote Modal */}
            {selectedPhoto && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={closeModal}
                >
                    <motion.div
                        className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", damping: 20 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={`/memories/memory-${selectedPhoto}.jpeg`}
                            alt={`Memory ${selectedPhoto}`}
                            className="w-full h-64 object-cover rounded-lg mb-6"
                        />
                        <div className="text-center">
                            <motion.p
                                className="text-2xl font-serif italic text-wine mb-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                "{currentQuote}"
                            </motion.p>
                            <motion.div
                                className="text-3xl text-primary"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                            >
                                ❤️
                            </motion.div>
                        </div>
                        <button
                            className="mt-6 w-full py-3 bg-gradient-to-r from-primary to-wine text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
                            onClick={closeModal}
                        >
                            Close
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </section>
    );
};

export default FloatingMemories;
