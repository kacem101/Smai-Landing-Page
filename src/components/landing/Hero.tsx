import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Feather, Layers, MonitorSmartphone } from 'lucide-react';
import OrbVisual from './OrbVisual';

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 pb-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50" />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-20 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col gap-8 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary w-fit shadow-[0_0_15px_rgba(124,58,237,0.2)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs font-mono font-medium tracking-wider uppercase">System Active • Version 2.4.1</span>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-display leading-[1.1] tracking-tight">
              Visibility in <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-cyan-400">
                Every Byte.
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl">
              One unified, AI-driven monitoring platform — endpoints, browsers, and networks in a single pane of glass — so threats are caught before they spread.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-mono text-sm tracking-wide shadow-[0_0_20px_rgba(124,58,237,0.4)]">
              <a href="#contact">
                REQUEST EARLY ACCESS
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/10 hover:bg-white/5 font-mono text-sm tracking-wide">
              <a href="#benefits">SEE HOW IT WORKS</a>
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-cyan-400 mb-1">
                <Feather className="w-4 h-4" />
                <span className="text-xs font-mono tracking-wider">FOOTPRINT</span>
              </div>
              <span className="text-2xl font-mono font-bold">Lightweight</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-primary mb-1">
                <Layers className="w-4 h-4" />
                <span className="text-xs font-mono tracking-wider">MODULES</span>
              </div>
              <span className="text-2xl font-mono font-bold">3 Unified</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-green-400 mb-1">
                <MonitorSmartphone className="w-4 h-4" />
                <span className="text-xs font-mono tracking-wider">PLATFORMS</span>
              </div>
              <span className="text-2xl font-mono font-bold">Cross-OS</span>
            </div>
          </div>
        </motion.div>

        {/* Visual Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="relative lg:h-[600px] flex items-center justify-center"
        >
          {/* Holographic Orb (3D rendered) */}
          <div className="relative w-full max-w-[560px] aspect-square flex items-center justify-center">
            {/* Outer rings */}
            <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_20s_linear_infinite] pointer-events-none" />
            <div className="absolute inset-8 rounded-full border border-cyan-400/20 animate-[spin_15s_linear_infinite_reverse] pointer-events-none" />
            <div className="absolute inset-16 rounded-full border border-primary/30 animate-[spin_10s_linear_infinite] pointer-events-none" />

            {/* Glow halo behind orb */}
            <div className="absolute inset-12 rounded-full bg-primary/30 blur-[80px] pointer-events-none" />

            {/* The 3D Orb (with static fallback) */}
            <div className="absolute inset-0 z-10">
              <OrbVisual />
            </div>

            {/* Floating Data Nodes */}
            <div className="absolute top-10 right-10 bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-lg shadow-xl z-20 flex flex-col gap-1 font-mono text-[10px] text-cyan-400 pointer-events-none">
              <span className="text-white/50">NODE_STATUS</span>
              <span>[SECURE] ENCRYPTED</span>
            </div>

            <div className="absolute bottom-20 left-4 bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-lg shadow-xl z-20 flex flex-col gap-1 font-mono text-[10px] text-primary pointer-events-none">
              <span className="text-white/50">THREAT_LEVEL</span>
              <span>NOMINAL / MONITORING</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
