import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import OpeningScene from "@/components/OpeningScene";
import HeroSection from "@/components/HeroSection";
import MemoryFlow from "@/components/MemoryFlow";
import RelationshipTimeline from "@/components/RelationshipTimeline";
import MemoryGallery from "@/components/MemoryGallery";
import FloatingMemories from "@/components/FloatingMemories";
import StackedMemories from "@/components/StackedMemories";
import LoveLetters from "@/components/LoveLetters";
import LoveAlbum from "@/components/LoveAlbum";
import InnerVoice from "@/components/InnerVoice";
import FinalScene from "@/components/FinalScene";
import SecretSurprise from "@/components/SecretSurprise";
import AudioController from "@/components/AudioController";
import FirstDateStory from "@/components/FirstDateStory";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/ScrollProgress";
import ThemeToggle from "@/components/ThemeToggle";

const Index = () => {
  const [showOpening, setShowOpening] = useState(true);
  const [hasReachedEnd, setHasReachedEnd] = useState(false);
  const endSentinelRef = useRef<HTMLDivElement>(null);

  const handleOpeningComplete = () => {
    setShowOpening(false);
  };

  // Detect when user has scrolled to the end
  useEffect(() => {
    if (showOpening) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasReachedEnd(true);
        }
      },
      { threshold: 0.5 }
    );

    if (endSentinelRef.current) {
      observer.observe(endSentinelRef.current);
    }

    return () => observer.disconnect();
  }, [showOpening]);

  return (
    <main className="bg-background text-foreground scrollbar-hide">
      <SmoothScroll />
      <ScrollProgress />
      <ThemeToggle />
      {/* Opening cinematic scene */}
      <AnimatePresence>
        {showOpening && (
          <OpeningScene onComplete={handleOpeningComplete} />
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className={showOpening ? "opacity-0" : "opacity-100 transition-opacity duration-1000"}>
        {/* Hero with parallax */}
        <HeroSection />

        {/* Memory flow - floating thoughts */}
        <MemoryFlow />

        {/* Relationship timeline */}
        <RelationshipTimeline />

        {/* First Date Story - with specific song */}
        <FirstDateStory />

        {/* Photo gallery with 3D effects */}
        <MemoryGallery />

        {/* Floating memories section */}
        <FloatingMemories />

        {/* 3D Stacked memories */}
        <StackedMemories />

        {/* Love Album */}
        <LoveAlbum />

        {/* Love Letters */}
        <LoveLetters />

        {/* Sakshi's inner voice */}
        <InnerVoice />

        {/* Final scene - the promise */}
        <FinalScene />

        {/* End sentinel for detecting scroll completion */}
        <div ref={endSentinelRef} className="h-1" />

        {/* Secret surprise - reveals after viewing everything */}
        <SecretSurprise isRevealed={hasReachedEnd} />

        {/* Footer */}
        <motion.footer
          className="py-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="divider-gold w-48 mx-auto mb-8" />
          <p className="text-whisper text-wine/80 mb-4">
            A love story written in moments
          </p>
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-sm font-serif text-gold-dust">Ayush</span>
            <span className="text-gold-dust/70">×</span>
            <span className="text-sm font-serif text-gold-dust">Sakshi</span>
          </div>
          <p className="text-date text-muted-foreground">
            31 January 2024 — Forever
          </p>
        </motion.footer>
      </div>

      {/* Audio controller */}
      <AudioController isVisible={!showOpening} />
    </main>
  );
};

export default Index;
