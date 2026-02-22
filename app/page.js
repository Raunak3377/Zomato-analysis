import AnimatedBackground from './components/AnimatedBackground';
import Hero from './components/Hero';
import Features from './components/Features';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import CTA from './components/CTA';

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <AnimatedBackground />
      <Hero />
      <Features />
      <Process />
      <Testimonials />
      <Pricing />
      <CTA />
    </main>
  );
}
