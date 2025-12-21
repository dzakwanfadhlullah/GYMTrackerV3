import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import SystemInsights from '@/components/sections/SystemInsights';
import Stats from '@/components/sections/Stats';
import Reviews from '@/components/sections/Reviews';
import Pricing from '@/components/sections/Pricing';
import CallToAction from '@/components/sections/CallToAction';
import Footer from '@/components/layout/Footer';
import FloatingParticles from '@/components/ui/FloatingParticles';

/**
 * Modern Next.js Migration: LiftNode Landing Page
 * Composition of modular components.
 */
export default function Home() {
  return (
    <main className="relative w-full min-h-screen bg-background text-foreground font-sans overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      <FloatingParticles />

      {/* Structural Components */}
      <Header />

      {/* Content Sections */}
      <Hero />
      <Features />
      <SystemInsights />
      <Stats />
      <Reviews />
      <Pricing />
      <CallToAction />

      {/* Structural Components */}
      <Footer />
    </main>
  );
}
