'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const plans = {
  monthly: [
    { name: 'Starter', price: '$19', detail: 'For early-stage teams' },
    { name: 'Pro', price: '$49', detail: 'For scaling products', featured: true },
    { name: 'Enterprise', price: '$99', detail: 'For advanced operations' },
  ],
  yearly: [
    { name: 'Starter', price: '$190', detail: 'For early-stage teams' },
    { name: 'Pro', price: '$490', detail: 'For scaling products', featured: true },
    { name: 'Enterprise', price: '$990', detail: 'For advanced operations' },
  ],
};

export default function Pricing() {
  const [mode, setMode] = useState('monthly');

  return (
    <section id="pricing" className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <h2 className="text-3xl font-semibold md:text-5xl">Simple Pricing</h2>
          <p className="mt-4 text-slate-300">Choose the plan that matches your growth stage.</p>
        </div>

        <div className="relative flex w-fit rounded-full border border-white/20 bg-white/[0.03] p-1">
          {['monthly', 'yearly'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMode(item)}
              className={`relative z-10 rounded-full px-4 py-2 text-sm capitalize transition ${
                mode === item ? 'text-white' : 'text-slate-400'
              }`}
            >
              {item}
              {mode === item && (
                <motion.span
                  layoutId="active-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-blue-500/30"
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {plans[mode].map((plan, idx) => (
          <motion.article
            key={plan.name}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: idx * 0.15 }}
            whileHover={{ scale: 1.03 }}
            className={`rounded-2xl border p-6 ${
              plan.featured
                ? 'border-blue-300/50 bg-blue-500/10 shadow-glow'
                : 'border-white/15 bg-white/[0.03]'
            }`}
          >
            <h3 className="text-xl font-medium">{plan.name}</h3>
            <p className="mt-4 text-4xl font-semibold">{plan.price}</p>
            <p className="mt-2 text-sm text-slate-300">{plan.detail}</p>
            <button
              type="button"
              className="mt-6 w-full rounded-lg border border-blue-300/40 bg-blue-500/10 py-2 text-sm transition hover:bg-blue-500/20"
            >
              Choose {plan.name}
            </button>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
