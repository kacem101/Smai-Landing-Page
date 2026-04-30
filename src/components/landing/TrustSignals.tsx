import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  GraduationCap,
  Landmark,
  HeartPulse,
  ShieldCheck,
  ServerCog,
  KeyRound,
} from 'lucide-react';

const designedFor = [
  {
    icon: Building2,
    title: 'Companies',
    body: 'Multi-department fleets needing unified visibility across staff devices.',
  },
  {
    icon: GraduationCap,
    title: 'Universities',
    body: 'Campus-scale endpoint and network monitoring with role-based access.',
  },
  {
    icon: Landmark,
    title: 'Government',
    body: 'Public institutions where data residency and compliance are non-negotiable.',
  },
  {
    icon: HeartPulse,
    title: 'Critical Sectors',
    body: 'Healthcare, finance and infrastructure operators that can\'t afford blind spots.',
  },
];

const principles = [
  {
    icon: ShieldCheck,
    label: 'Privacy by design',
    body: 'Telemetry processed inside your perimeter — no mandatory cloud egress.',
  },
  {
    icon: ServerCog,
    label: 'On-prem compatible',
    body: 'Deploys on your own infrastructure when sovereignty matters.',
  },
  {
    icon: KeyRound,
    label: 'Role-aware access',
    body: 'Separates IT support from security admin responsibilities by default.',
  },
];

export default function TrustSignals() {
  return (
    <section id="trust" className="py-32 relative z-20 bg-black/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Academic backing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/10 bg-gradient-to-br from-primary/10 via-transparent to-cyan-500/5 p-8 md:p-12 mb-20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="relative grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center">
            <div className="flex items-center justify-center w-24 h-24 rounded-2xl bg-black/60 border border-white/10 shrink-0">
              <ShieldCheck className="w-12 h-12 text-primary" />
            </div>
            <div>
              <span className="text-primary font-mono text-xs tracking-widest uppercase mb-2 block">
                Academic Backing
              </span>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-3">
                Engineered at the National School of Cybersecurity
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-2xl">
                SMAI is a multidisciplinary research project from{' '}
                <span className="text-white font-medium">NSCS, Algeria</span> —
                a national institution dedicated to training the next generation
                of cybersecurity engineers. Built under academic supervision and
                grounded in current threat-detection research.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Designed for */}
        <div className="mb-20">
          <div className="max-w-3xl mb-12">
            <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2 block">
              Designed For
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Organisations that can’t afford to look away.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {designedFor.map((d, i) => (
              <motion.div
                key={d.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-400/30 transition-colors"
              >
                <div className="inline-flex w-10 h-10 items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4">
                  <d.icon className="w-5 h-5" />
                </div>
                <h4 className="font-display font-semibold text-white mb-2">
                  {d.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {d.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Operating principles */}
        <div>
          <div className="max-w-3xl mb-12">
            <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">
              Operating Principles
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Trust isn’t a feature — it’s the architecture.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {principles.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex gap-4 p-5 rounded-xl bg-white/[0.02] border border-white/5"
              >
                <div className="inline-flex w-10 h-10 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary shrink-0">
                  <p.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white mb-1">
                    {p.label}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
