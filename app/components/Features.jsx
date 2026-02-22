'use client';

import { motion } from 'framer-motion';
import { Gauge, Layers3, ShieldCheck, Sparkles } from 'lucide-react';

const features = [
  {
    title: 'Realtime Insights',
    description: 'Monitor performance in one clean dashboard with instant reporting and trend visibility.',
    icon: Gauge,
  },
  {
    title: 'Modular Workflows',
    description: 'Build, test, and iterate faster with reusable flow blocks and team-ready controls.',
    icon: Layers3,
  },
  {
    title: 'Enterprise Security',
    description: 'Protect every touchpoint with encrypted infrastructure and strict access controls.',
    icon: ShieldCheck,
  },
  {
    title: 'AI Enhancements',
    description: 'Automate repetitive operations and deliver better user outcomes with adaptive logic.',
    icon: Sparkles,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Features() {
  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={container}
      >
        <motion.h2 variants={item} className="text-3xl font-semibold md:text-5xl">
          Purpose-built Features
        </motion.h2>
        <motion.p variants={item} className="mt-4 max-w-2xl text-slate-300">
          Every interaction is engineered for clarity, speed, and confidence.
        </motion.p>

        <motion.div variants={container} className="mt-10 grid gap-5 md:grid-cols-2">
          {features.map(({ title, description, icon: Icon }) => (
            <motion.article
              key={title}
              variants={item}
              whileHover={{ y: -6, scale: 1.01 }}
              className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.02)] transition hover:border-blue-300/40 hover:shadow-glow"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="mb-4 inline-flex rounded-lg border border-blue-300/40 bg-blue-500/10 p-2"
              >
                <Icon className="h-5 w-5 text-blue-200" />
              </motion.div>
              <h3 className="text-xl font-medium">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
