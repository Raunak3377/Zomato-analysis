'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Ava Morgan',
    role: 'Head of Growth, Vektor',
    text: 'We doubled demo bookings in six weeks after switching to this experience-first landing structure.',
    avatar: '/avatar-1.svg',
  },
  {
    name: 'Leo Park',
    role: 'Founder, Brightlane',
    text: 'The polish and motion quality made our product feel enterprise-grade from day one.',
    avatar: '/avatar-2.svg',
  },
  {
    name: 'Nina Walsh',
    role: 'Marketing Lead, CobaltX',
    text: 'Fast load times, zero layout shifts, and strong conversion data across mobile and desktop.',
    avatar: '/avatar-3.svg',
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const item = useMemo(() => testimonials[index], [index]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3600);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
      <motion.h2
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="text-3xl font-semibold md:text-5xl"
      >
        Teams Love the Velocity
      </motion.h2>

      <div className="mt-10 overflow-hidden rounded-3xl border border-white/15 bg-white/[0.03] p-8">
        <AnimatePresence mode="wait">
          <motion.article
            key={item.name}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) {
                setIndex((prev) => (prev + 1) % testimonials.length);
              }
              if (info.offset.x > 80) {
                setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
              }
            }}
            className="flex flex-col gap-5 md:flex-row md:items-center"
          >
            <Image
              src={item.avatar}
              alt={item.name}
              width={72}
              height={72}
              className="h-[72px] w-[72px] rounded-full border border-blue-300/40"
            />
            <div>
              <p className="text-lg leading-relaxed text-slate-100 md:text-xl">“{item.text}”</p>
              <p className="mt-4 font-medium text-blue-100">{item.name}</p>
              <p className="text-sm text-slate-300">{item.role}</p>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
