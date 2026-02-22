'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

export default function Hero() {
  const { scrollY } = useScroll();
  const yGlow = useTransform(scrollY, [0, 500], [0, 120]);

  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center px-6 py-24">
      <motion.div style={{ y: yGlow }} className="absolute inset-0">
        <div className="glow-orb left-[16%] top-20 h-72 w-72 bg-blue-500/20" />
        <div className="glow-orb right-[18%] top-40 h-80 w-80 bg-indigo-400/20" />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative z-20 mx-auto max-w-4xl text-center"
      >
        <motion.p variants={itemVariants} className="mb-5 text-sm uppercase tracking-[0.28em] text-blue-300">
          Modern SaaS Growth Platform
        </motion.p>
        <motion.h1
          variants={itemVariants}
          className="text-4xl font-semibold leading-tight md:text-6xl lg:text-7xl"
        >
          Launch Faster with a Landing Experience That Converts.
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="mx-auto mt-6 max-w-2xl text-base text-slate-300 md:text-lg"
        >
          NebulaFlow helps teams ship polished product journeys with premium visuals, smooth motion, and
          conversion-first sections ready for scale.
        </motion.p>
        <motion.a
          variants={itemVariants}
          href="#pricing"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="pulse-soft mt-10 inline-flex items-center gap-2 rounded-full border border-blue-400/50 bg-blue-500/15 px-7 py-3 text-sm font-medium text-blue-100 shadow-glow transition hover:bg-blue-500/25"
        >
          Start Free Trial
          <ArrowRight className="h-4 w-4" />
        </motion.a>
      </motion.div>
    </section>
  );
}
