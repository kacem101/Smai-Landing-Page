import React from 'react';
import { motion } from 'framer-motion';
import { ShieldX, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ProblemSolution() {
  return (
    <section id="platform" className="py-32 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">The Fragmentation Protocol is Failing.</h2>
          <p className="text-lg text-muted-foreground">
            Modern SOCs are overwhelmed by disconnected tools. Endpoint monitoring, network traffic, and web activity exist in silos. Threats slip through the gaps while analysts drown in noise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Problem */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-destructive/5 border border-destructive/20 p-8 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-destructive/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="mb-6 inline-flex p-3 rounded-xl bg-destructive/10 text-destructive">
              <ShieldX className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-display font-semibold mb-4 text-white/90">The Old Paradigm</h3>
            <ul className="space-y-4 font-mono text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-destructive mt-0.5">■</span>
                Fragmented visibility across endpoints, network, and web
              </li>
              <li className="flex items-start gap-3">
                <span className="text-destructive mt-0.5">■</span>
                High volume of false-positive alerts causing alert fatigue
              </li>
              <li className="flex items-start gap-3">
                <span className="text-destructive mt-0.5">■</span>
                Delayed response times due to manual correlation
              </li>
              <li className="flex items-start gap-3">
                <span className="text-destructive mt-0.5">■</span>
                Blind spots in HTTPS traffic and shadow IT usage
              </li>
            </ul>
          </motion.div>

          {/* Solution */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-primary/5 border border-primary/20 p-8 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="mb-6 inline-flex p-3 rounded-xl bg-primary/10 text-primary shadow-[0_0_15px_rgba(124,58,237,0.2)]">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-display font-semibold mb-4 text-white">The SMAI Architecture</h3>
            <ul className="space-y-4 font-mono text-sm text-muted-foreground">
              <li className="flex items-start gap-3 text-white/80">
                <span className="text-primary mt-0.5">■</span>
                Unified telemetry ingestion from OS, network, and browser
              </li>
              <li className="flex items-start gap-3 text-white/80">
                <span className="text-primary mt-0.5">■</span>
                AI-driven correlation engine filtering noise from signal
              </li>
              <li className="flex items-start gap-3 text-white/80">
                <span className="text-primary mt-0.5">■</span>
                Sub-second automated threat classification and containment
              </li>
              <li className="flex items-start gap-3 text-white/80">
                <span className="text-primary mt-0.5">■</span>
                Single pane of glass for Security Admins and IT Support
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
