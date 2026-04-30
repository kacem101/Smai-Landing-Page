import React from 'react';
import Hero from '@/components/landing/Hero';
import Stats from '@/components/landing/Stats';
import ProblemSolution from '@/components/landing/ProblemSolution';
import Benefits from '@/components/landing/Benefits';
import Pillars from '@/components/landing/Pillars';
import DashboardPreview from '@/components/landing/DashboardPreview';
import TrustSignals from '@/components/landing/TrustSignals';
import Team from '@/components/landing/Team';
import FinalCTA from '@/components/landing/FinalCTA';
import Footer from '@/components/landing/Footer';
import Navbar from '@/components/landing/Navbar';

export default function Landing() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground overflow-x-hidden selection:bg-primary/30 selection:text-primary-foreground">
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03] scanlines mix-blend-overlay"></div>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Stats />
        <ProblemSolution />
        <Benefits />
        <Pillars />
        <DashboardPreview />
        <TrustSignals />
        <Team />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}
