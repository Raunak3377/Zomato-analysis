'use client';

import { motion } from 'framer-motion';

const steps = ['Setup', 'Launch', 'Optimize', 'Scale'];

export default function Process() {
  return (
    <section id="process" className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <h2 className="text-3xl font-semibold md:text-5xl">From Idea to Scale</h2>
        <p className="mt-4 max-w-2xl text-slate-300">A streamlined process that grows with your product lifecycle.</p>
      </motion.div>

      <div className="relative mt-12">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="absolute left-0 top-5 h-0.5 w-full origin-left bg-gradient-to-r from-blue-400 to-cyan-300"
        />

        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((step, idx) => (
            <motion.article
              key={step}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: idx * 0.15 }}
              className="relative rounded-xl border border-white/10 bg-slate-900/45 p-5 backdrop-blur-sm"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-300/40 bg-blue-500/15 text-sm font-semibold text-blue-100">
                {idx + 1}
              </div>
              <h3 className="text-lg font-medium">{step}</h3>
              <p className="mt-2 text-sm text-slate-300">
                {step} your workflows with guided automation and clear milestones for each release stage.
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
