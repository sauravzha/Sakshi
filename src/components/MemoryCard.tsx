import { motion } from "framer-motion";
import { useState } from "react";

interface MemoryCardProps {
  image: string;
  caption: string;
  index: number;
}

const MemoryCard = ({ image, caption, index }: MemoryCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  // Offset patterns for organic floating layout
  const offsets = [
    { x: 0, y: 0, rotate: -2 },
    { x: 20, y: 10, rotate: 1 },
    { x: -15, y: 5, rotate: -1 },
    { x: 10, y: -5, rotate: 2 },
    { x: -5, y: 15, rotate: -1.5 },
  ];

  const offset = offsets[index % offsets.length];

  return (
    <motion.div
      className="relative group cursor-pointer"
      style={{
        transform: `translateX(${offset.x}px) translateY(${offset.y}px) rotate(${offset.rotate}deg)`,
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94] 
      }}
    >
      {/* Soft glow behind */}
      <motion.div
        className="absolute -inset-4 rounded-2xl bg-primary/10 blur-2xl"
        animate={{
          opacity: isHovered ? 0.5 : 0.2,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.6 }}
      />

      {/* Glass frame */}
      <motion.div
        className="relative memory-glass rounded-xl overflow-hidden romantic-hover"
        animate={{
          rotateY: isHovered ? 5 : 0,
          rotateX: isHovered ? -5 : 0,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Reflection overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none z-10" />
        
        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          <motion.img
            src={image}
            alt={caption}
            className="w-full h-full object-cover memory-image"
            animate={{
              filter: isHovered 
                ? "saturate(1.15) contrast(1.05) brightness(1.05)" 
                : "saturate(1.05) contrast(1.02) brightness(1.02)",
              scale: isHovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.6 }}
          />
          
          {/* Soft vignette on image */}
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-rose-soft/20 pointer-events-none" />
        </div>

        {/* Caption */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white/90 via-white/60 to-transparent"
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : 10,
          }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-whisper text-foreground text-sm md:text-base text-center">
            {caption}
          </p>
        </motion.div>
      </motion.div>

      {/* Soft reflection below */}
      <motion.div
        className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-primary/10 blur-xl rounded-full"
        animate={{
          opacity: isHovered ? 0.4 : 0.15,
          scaleX: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  );
};

export default MemoryCard;
