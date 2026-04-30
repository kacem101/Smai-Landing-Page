import React from 'react';
import { motion } from 'framer-motion';
import { Laptop, Globe, LayoutDashboard } from 'lucide-react';

const pillars = [
  {
    icon: Laptop,
    title: "System Monitoring Agents",
    description: "Lightweight, silent services deployed on user devices. Continuously tracking system performance, user actions, file modifications, USB usage, and raw network behavior.",
    color: "from-blue-500/20 to-cyan-500/5",
    border: "border-blue-500/20",
    iconColor: "text-blue-400"
  },
  {
    icon: Globe,
    title: "Browser Extension",
    description: "Deep web activity observation. Actively blocks phishing attempts, restricts access to known malicious domains, and flags suspicious file downloads in real time.",
    color: "from-purple-500/20 to-primary/5",
    border: "border-purple-500/20",
    iconColor: "text-purple-400"
  },
  {
    icon: LayoutDashboard,
    title: "Central AI Dashboard",
    description: "The brain of the operation. Aggregates all telemetry, classifies risk using advanced AI models, dispatches real-time alerts, and generates visual forensic reports.",
    color: "from-cyan-500/20 to-emerald-500/5",
    border: "border-cyan-500/20",
    iconColor: "text-cyan-400"
  }
];

export default function Pillars() {
  return (
    <section id="pillars" className="py-24 relative z-20 bg-black/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">Architecture</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold">Three Pillars of Visibility.</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`p-8 rounded-2xl bg-gradient-to-br ${pillar.color} border ${pillar.border} backdrop-blur-sm relative overflow-hidden group hover:border-white/20 transition-colors`}
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <pillar.icon className="w-32 h-32" />
              </div>
              
              <div className={`mb-6 inline-flex p-3 rounded-xl bg-black/50 border border-white/5 ${pillar.iconColor}`}>
                <pillar.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-display font-bold mb-4">{pillar.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {pillar.description}
              </p>

              <div className="mt-8 pt-6 border-t border-white/5 font-mono text-xs text-white/40 group-hover:text-white/60 transition-colors">
                [MODULE_STATUS: OPERATIONAL]
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
