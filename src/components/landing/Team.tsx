import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Compass } from 'lucide-react';

const team = [
  'Medjitna Belkacem',
  'Harnane Sami Youcef',
  'Kraloua Khouloud',
  'Yakoubi Ahmed Moncef',
  'Berrahia Hamssa Oumaima',
];

export default function Team() {
  return (
    <section id="team" className="py-32 relative z-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <span className="text-primary font-mono text-sm tracking-widest uppercase">
              Our Mission
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight">
              Cybersecurity tools shouldn’t feel like a black box.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We started SMAI because the teams defending real organisations are
              drowning in disconnected tools and noisy alerts. Our goal is a
              monitoring platform that’s honest about what it sees, transparent
              about how it decides, and lightweight enough to live everywhere it
              needs to.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <Target className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-display font-semibold text-sm text-white mb-1">
                    Focus
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Detection that respects analyst time.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <Compass className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-display font-semibold text-sm text-white mb-1">
                    Posture
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Privacy-first. Sovereignty-aware.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Team */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 relative overflow-hidden"
          >
            <div className="inline-flex items-center justify-center p-3 rounded-xl bg-primary/10 border border-primary/20 mb-5">
              <Shield className="w-6 h-6 text-primary" />
            </div>

            <h3 className="text-xl font-display font-semibold mb-2">
              The team behind SMAI
            </h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              A multidisciplinary engineering team at the{' '}
              <span className="text-white font-medium">
                National School of Cybersecurity (NSCS, Algeria)
              </span>
              .
            </p>

            <div className="flex flex-wrap gap-2">
              {team.map((name, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="px-3 py-1.5 rounded-md bg-white/5 border border-white/10 font-mono text-xs text-white/80 hover:bg-white/10 hover:text-white hover:border-primary/40 transition-colors cursor-default"
                >
                  {name}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
