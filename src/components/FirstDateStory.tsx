
import { useAudio } from "@/contexts/AudioContext";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const FirstDateStory = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const isInView = useInView(containerRef, { amount: 0.3 }); // Trigger when 30% visible
    const [hasInteracted, setHasInteracted] = useState(false);
    const { setSuppressed } = useAudio();

    // Initialize audio
    useEffect(() => {
        audioRef.current = new Audio("/first-date-song.mp3");
        audioRef.current.loop = true;
        audioRef.current.volume = 0; // Start silent for fade in

        // Browser autoplay policy requires user interaction first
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

    // Handle Play/Pause and Global Suppression based on visibility
    useEffect(() => {
        if (!audioRef.current) return;

        if (isInView) {
            // Suppress Main Background Music
            setSuppressed(true);

            // Play Local Audio
            if (hasInteracted) {
                const playPromise = audioRef.current.play();
                if (playPromise !== undefined) {
                    playPromise.catch((error) => {
                        console.log("Audio play failed:", error);
                    });
                }

                // Smooth volume fade in
                const fadeIn = setInterval(() => {
                    if (audioRef.current && audioRef.current.volume < 0.5) {
                        audioRef.current.volume = Math.min(0.5, audioRef.current.volume + 0.05);
                    } else {
                        clearInterval(fadeIn);
                    }
                }, 200);
                return () => clearInterval(fadeIn);
            }
        } else {
            // Release Main Background Music
            setSuppressed(false);

            // Stop Local Audio - Fade out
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

    return (
        <section ref={containerRef} className="relative py-32 overflow-hidden bg-rose-50/30">
            {/* Soft background elements */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent" />

            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">

                    {/* Photo Side */}
                    <motion.div
                        className="w-full md:w-5/12 relative"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
                            {/* Frame */}
                            <div className="absolute inset-0 border-[12px] border-white z-10 rounded-2xl pointer-events-none" />

                            <img
                                src="/memories/memory-15.jpeg"
                                alt="Our First Date"
                                className="w-full h-[500px] object-cover"
                            />

                            {/* Overlay texture */}
                            <div className="absolute inset-0 bg-sepia/20 mix-blend-overlay pointer-events-none" />
                        </div>

                        {/* Decorative elements */}
                        <motion.div
                            className="absolute -top-6 -left-6 text-6xl text-wine/20 z-0"
                            animate={{ rotate: [0, 10, 0] }}
                            transition={{ duration: 5, repeat: Infinity }}
                        >
                            ✿
                        </motion.div>
                    </motion.div>

                    {/* Text Side */}
                    <motion.div
                        className="w-full md:w-7/12"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <div className="mb-8">
                            <span className="text-secondary tracking-[0.2em] text-sm uppercase font-semibold">Remember Our First Date</span>
                            <h2 className="text-4xl md:text-5xl font-serif text-wine mt-2 mb-6">Our First Date – From Me to You</h2>
                            <div className="w-20 h-0.5 bg-gold-dust/50 mb-8" />
                        </div>

                        <div className="space-y-6 text-lg font-serif text-foreground/80 leading-relaxed max-h-[60vh] overflow-y-auto pr-4 scrollbar-hide">
                            <p>We weren’t officially in a relationship back then. <br />
                                Neither of us had said it out loud. <br />
                                No labels, no promises—just a quiet feeling that something was already there.</p>

                            <p className="font-medium text-wine">That day, we ordered chilli potatoes. <br />
                                It sounds small, but it wasn’t.</p>

                            <p>You picked up the fork, smiled, and offered me the first bite with your own hand. <br />
                                And instead of letting you feed me, I did the most "me" thing—I took the fork from your hand and ate it myself.</p>

                            <p>I still remember the look on your face. <br />
                                A little surprised. <br />
                                A little disappointed. <br />
                                Trying not to show it.</p>

                            <p>And I realized it immediately. <br />
                                I laughed, apologized, tried to cover up my awkwardness with words— <br />
                                but the moment had already spoken for itself.</p>

                            <div className="pl-6 border-l-2 border-gold-dust/30 italic text-wine/70 my-8">
                                "That was us back then. Clumsy. Unspoken. Learning how to care without knowing the rules yet."
                            </div>

                            <p>What hurts to admit is that a year later, between July and the end of August 2024, we almost stopped talking. <br />
                                Those were the hardest days for us. <br />
                                And I know—deep down—that my own foolishness played a part in it.</p>

                            <p>But when I look back now, I don’t just see mistakes. <br />
                                I see how real we were. <br />
                                How much we cared, even when we didn’t know how to say it properly.</p>

                            <p>That first date wasn’t perfect. <br />
                                But it was honest. <br />
                                And somehow, in all its awkwardness, it was the beginning of us.</p>

                            <p className="text-xl text-wine font-medium pt-4">
                                And if I could go back, <br />
                                I’d let you feed me that first bite— <br />
                                and maybe say everything I didn’t know how to say back then.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>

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
                <span className="text-xs font-serif text-wine tracking-widest uppercase">Now Playing: Dhun Story</span>
            </motion.div>
        </section>
    );
};

export default FirstDateStory;
