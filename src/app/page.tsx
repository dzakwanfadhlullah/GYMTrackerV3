import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import Reviews from '@/components/sections/Reviews';
import Pricing from '@/components/sections/Pricing';
import Footer from '@/components/layout/Footer';

/**
 * Modern Next.js Migration: GymTracker V3.2 Landing Page
 * Composition of modular components.
 */
export default function Home() {
  return (
    <main className="w-full min-h-screen bg-background text-foreground font-sans overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      {/* Structural Components */}
      <Header />

      {/* Content Sections */}
      <Hero />
      <Features />
      <Reviews />
      <Pricing />

      {/* Structural Components */}
      <Footer />
    </main>
  );
}
