import React from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  EyeOff,
  Eye,
  Brain,
  Feather,
  Lock,
} from 'lucide-react';

const benefits = [
  {
    icon: Eye,
    title: 'Total Visibility',
    body: 'See endpoint, browser, and network activity from a single pane of glass — no more flipping between five tools.',
  },
  {
    icon: Zap,
    title: 'Faster Detection',
    body: 'Correlated, real-time signals surface anomalies the moment they happen — not in tomorrow\'s log review.',
  },
  {
    icon: EyeOff,
    title: 'Less Alert Fatigue',
    body: 'AI classification ranks risk so analysts focus on what matters and ignore the noise.',
  },
  {
    icon: Brain,
    title: 'AI-Augmented Analysis',
    body: 'Models trained on system, web, and network behaviour learn what "normal" looks like for your fleet.',
  },
  {
    icon: Feather,
    title: 'Lightweight by Design',
    body: 'Agents are built to stay quiet — minimal CPU and memory overhead so your endpoints stay productive.',
  },
  {
    icon: Lock,
    title: 'Privacy Conscious',
    body: 'Telemetry stays inside your perimeter. Built for organisations that can\'t hand their data to a third party.',
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-32 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">
            Why SMAI
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight">
            Built around the outcomes <br className="hidden md:block" />
            security teams actually want.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group relative p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-primary/40 hover:bg-white/[0.04] transition-all overflow-hidden"
            >
              <div className="absolute -inset-px rounded-xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative flex flex-col gap-4">
                <div className="inline-flex w-11 h-11 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary">
                  <b.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-lg text-white">
                  {b.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {b.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
