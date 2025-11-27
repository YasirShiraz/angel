import { motion } from 'motion/react';

export function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large Gold Circle */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-20 right-10 w-64 h-64 rounded-full bg-gradient-to-br from-[#D4AF37]/10 to-[#F4D03F]/5 blur-3xl"
      />

      {/* Medium Gold Circle */}
      <motion.div
        animate={{
          y: [0, 40, 0],
          x: [0, -20, 0],
          scale: [1, 0.9, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute bottom-20 left-20 w-48 h-48 rounded-full bg-gradient-to-br from-[#F4D03F]/10 to-[#D4AF37]/5 blur-3xl"
      />

      {/* Small Gold Circle */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, 15, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full bg-gradient-to-br from-[#D4AF37]/15 to-transparent blur-2xl"
      />

      {/* Sparkle Elements */}
      <motion.div
        animate={{
          opacity: [0.3, 0.8, 0.3],
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-40 right-1/4 w-2 h-2 bg-[#D4AF37] rounded-full"
      />

      <motion.div
        animate={{
          opacity: [0.4, 1, 0.4],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute bottom-40 right-1/3 w-3 h-3 bg-[#F4D03F] rounded-full"
      />

      <motion.div
        animate={{
          opacity: [0.2, 0.6, 0.2],
          scale: [1, 1.8, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute top-1/3 left-1/3 w-1.5 h-1.5 bg-[#D4AF37] rounded-full"
      />
    </div>
  );
}
