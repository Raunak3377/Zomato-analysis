'use client';

import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-hero-gradient gradient-shift">
      <motion.div
        className="glow-orb left-[8%] top-[14%] h-56 w-56 bg-blue-500/30"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, ease: 'easeOut', repeat: Infinity }}
      />
      <motion.div
        className="glow-orb right-[10%] top-[22%] h-72 w-72 bg-indigo-500/25"
        animate={{ x: [0, -40, 0], y: [0, 25, 0] }}
        transition={{ duration: 12, ease: 'easeOut', repeat: Infinity }}
      />
      <motion.div
        className="glow-orb bottom-[12%] left-1/3 h-64 w-64 bg-cyan-500/20"
        animate={{ x: [0, 20, 0], y: [0, -30, 0] }}
        transition={{ duration: 11, ease: 'easeOut', repeat: Infinity }}
      />
    </div>
  );
}
