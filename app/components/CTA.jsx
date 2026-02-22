'use client';

import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-6 pb-16 pt-8 md:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-3xl border border-blue-300/25 bg-gradient-to-br from-blue-500/15 via-slate-900 to-slate-950 p-8 md:p-12"
      >
        <div className="glow-orb -right-10 -top-8 h-48 w-48 bg-blue-500/30" />
        <h2 className="relative text-3xl font-semibold md:text-5xl">Ready to ship your next growth phase?</h2>
        <p className="relative mt-4 max-w-xl text-slate-200">
          Join teams building premium digital experiences with faster iteration and stronger conversion.
        </p>

        <form className="relative mt-8 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            placeholder="Enter your email"
            className="w-full rounded-lg border border-white/20 bg-black/30 px-4 py-3 text-sm placeholder:text-slate-400 sm:max-w-sm"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="rounded-lg border border-blue-300/40 bg-blue-500/20 px-5 py-3 text-sm font-medium shadow-glow"
          >
            Book a Demo
          </motion.button>
        </form>
      </motion.div>
    </footer>
  );
}
