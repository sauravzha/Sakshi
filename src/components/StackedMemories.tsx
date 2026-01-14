import { useAudio } from "@/contexts/AudioContext";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useState, useRef, useEffect } from "react";

// More romantic quotes
const romanticQuotes = [
    "You're the poetry I never knew how to write.",
    "My heart found its rhythm when it found you.",
    "You are the answer to every prayer I ever said.",
    "In your arms, I've found my forever place.",
    "You make my heart skip a beat, every single day.",
    "Falling for you was the best decision I never made.",
    "You're not just my love, you're my best friend.",
    "Every day with you is a page in our beautiful story.",
    "You're the magic that makes my life extraordinary.",
    "My love for you grows stronger with every heartbeat.",
    "You complete me in ways words can't describe.",
    "Being with you feels like coming home.",
    "You turned my world into a fairytale.",
    "Your smile is my favorite sight in the world.",
    "I loved you then, I love you now, I'll love you forever.",
    "You're the calm to my storm.",
    "With you, I've found my happy ending.",
];

// Use remaining photos for stacked section (13-29)
const stackedPhotos = Array.from({ length: 17 }, (_, i) => ({
    id: i + 13,
    src: `/memories/memory-${i + 13}.jpeg`,
    quote: romanticQuotes[i % romanticQuotes.length],
}));

const StackedMemories = () => {
    const [selectedPhoto, setSelectedPhoto] = useState<typeof stackedPhotos[0] | null>(null);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const containerRef = useRef<HTMLElement>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const isInView = useInView(containerRef, { amount: 0.1 });
    const { setSuppressed } = useAudio();

    // Initialize audio
    useEffect(() => {
        audioRef.current = new Audio("/stack-song.mp3");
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

            // Try play
            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(e => {
                    console.warn("Stacked audio blocked:", e);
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
        <section ref={containerRef} className="relative py-24 overflow-hidden">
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
                <span className="text-xs font-serif text-wine tracking-widest uppercase">Now Playing: Stack of Love</span>
            </motion.div>

            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-rose-soft/20 to-petal/30" />

            {/* Section header */}
            <motion.div
                className="relative z-10 text-center mb-20 px-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <p className="text-date text-primary/60 mb-4">Stack of Love</p>
                <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-4">
                    Precious Moments
                </h2>
                <p className="text-lg font-serif italic text-wine/70">
                    Hover to explore, click to feel the love
                </p>
                <div className="divider-gold w-32 mx-auto mt-8" />
            </motion.div>

            {/* Long Distance Love Animation - Jamnagar to Delhi */}
            <motion.div
                className="relative z-0 max-w-2xl mx-auto mb-12 h-32 flex items-center justify-center px-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                {/* Route Line */}
                <div className="absolute top-1/2 left-10 right-10 h-0.5 border-t-2 border-dashed border-rose-300/50" />

                {/* Cities */}
                <div className="absolute top-1/2 left-4 md:left-10 -translate-y-1/2 flex flex-col items-center">
                    <div className="w-3 h-3 bg-wine rounded-full mb-2" />
                    <span className="text-wine font-serif font-bold text-sm md:text-base">Jamnagar</span>
                </div>

                <div className="absolute top-1/2 right-4 md:right-10 -translate-y-1/2 flex flex-col items-center">
                    <div className="w-3 h-3 bg-wine rounded-full mb-2" />
                    <span className="text-wine font-serif font-bold text-sm md:text-base">Delhi</span>
                </div>

                {/* Flying Plane */}
                <motion.div
                    className="absolute top-1/2 -translate-y-1/2 text-2xl md:text-4xl text-wine drop-shadow-md z-10"
                    animate={{
                        left: ["10%", "90%"],
                        rotate: [0, 5, -5, 0], // Slight wobble for realism
                    }}
                    transition={{
                        duration: 8,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                >
                    ✈️
                </motion.div>

                {/* Floating Hearts along the path */}
                <motion.div
                    className="absolute top-1/2 left-1/4 -translate-y-6 text-xl text-rose-400"
                    animate={{ y: [-24, -30, -24], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    💕
                </motion.div>
                <motion.div
                    className="absolute top-1/2 left-2/3 -translate-y-8 text-xl text-rose-400"
                    animate={{ y: [-32, -40, -32], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
                >
                    💖
                </motion.div>

                <p className="absolute -bottom-8 text-xs text-wine/50 font-serif italic">
                    Miles represent the distance, not the love
                </p>
            </motion.div>

            {/* 3D Stacked photos */}
            <div className="relative z-10 flex justify-center items-center min-h-[500px] perspective-1000">
                <div
                    className="relative w-72 h-80 md:w-80 md:h-96 [perspective:1000px]"
                >
                    {stackedPhotos.map((photo, index) => {
                        const isHovered = hoveredIndex === index;
                        const spreadAngle = hoveredIndex !== null
                            ? (index - hoveredIndex) * 8
                            : index * 2 - stackedPhotos.length;
                        const spreadX = hoveredIndex !== null
                            ? (index - hoveredIndex) * 30
                            : 0;
                        const zIndex = hoveredIndex === index
                            ? 100
                            : stackedPhotos.length - Math.abs(hoveredIndex !== null ? index - hoveredIndex : index);

                        return (
                            <motion.div
                                key={photo.id}
                                className="absolute inset-0 cursor-pointer"
                                style={{
                                    zIndex,
                                    transformStyle: "preserve-3d",
                                }}
                                initial={{
                                    rotateY: index * 3,
                                    rotateZ: index * 2 - 15,
                                    x: 0,
                                    y: index * -2,
                                }}
                                animate={{
                                    rotateY: isHovered ? 0 : spreadAngle,
                                    rotateZ: isHovered ? 0 : spreadAngle / 2,
                                    x: isHovered ? 0 : spreadX,
                                    y: isHovered ? -30 : index * -2,
                                    scale: isHovered ? 1.1 : 1,
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 200,
                                    damping: 20
                                }}
                                onHoverStart={() => setHoveredIndex(index)}
                                onHoverEnd={() => setHoveredIndex(null)}
                                onClick={() => setSelectedPhoto(photo)}
                            >
                                {/* Photo card with 3D effect */}
                                <div className="w-full h-full bg-white p-3 rounded-xl shadow-xl relative overflow-hidden transform-gpu">
                                    {/* Photo */}
                                    <img
                                        src={photo.src}
                                        alt={`Memory ${photo.id}`}
                                        className="w-full h-full object-cover object-top rounded-lg"
                                        loading="lazy"
                                    />

                                    {/* Overlay on hover */}
                                    <motion.div
                                        className="absolute inset-3 rounded-lg bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center pb-4"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: isHovered ? 1 : 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <span className="text-white font-serif text-sm">Click to reveal ♡</span>
                                    </motion.div>

                                    {/* Shine effect */}
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
                                        initial={{ x: "-100%" }}
                                        animate={{ x: isHovered ? "100%" : "-100%" }}
                                        transition={{ duration: 0.6 }}
                                    />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Instructions */}
            <motion.p
                className="text-center text-muted-foreground mt-12"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                ✨ Hover over the stack to spread • Click any photo for a special message ✨
            </motion.p>

            {/* Quote Modal */}
            <AnimatePresence>
                {selectedPhoto && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md px-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedPhoto(null)}
                    >
                        <motion.div
                            className="bg-gradient-to-br from-white to-rose-blush rounded-3xl p-6 max-w-md w-full shadow-2xl overflow-hidden"
                            initial={{ scale: 0.5, rotateY: -30, opacity: 0 }}
                            animate={{ scale: 1, rotateY: 0, opacity: 1 }}
                            exit={{ scale: 0.5, rotateY: 30, opacity: 0 }}
                            transition={{ type: "spring", damping: 20, stiffness: 200 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Decorative hearts */}
                            <div className="absolute top-4 right-4 text-2xl opacity-30">💕</div>
                            <div className="absolute bottom-4 left-4 text-2xl opacity-30">💕</div>

                            {/* Photo */}
                            <div className="relative mb-6">
                                <img
                                    src={selectedPhoto.src}
                                    alt={`Memory ${selectedPhoto.id}`}
                                    className="w-full h-72 object-cover rounded-2xl shadow-lg"
                                />
                                <motion.div
                                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-full p-3 shadow-lg"
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                    <span className="text-2xl">❤️</span>
                                </motion.div>
                            </div>

                            {/* Quote */}
                            <motion.div
                                className="text-center pt-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                <p className="text-2xl font-serif italic text-wine leading-relaxed mb-6">
                                    "{selectedPhoto.quote}"
                                </p>
                                <p className="text-sm text-muted-foreground mb-4">
                                    — With all my love, Ayush 💝
                                </p>
                            </motion.div>

                            {/* Close button */}
                            <motion.button
                                className="w-full py-3 bg-gradient-to-r from-wine to-primary text-white rounded-xl font-medium shadow-lg"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setSelectedPhoto(null)}
                            >
                                Close with Love 💕
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default StackedMemories;
