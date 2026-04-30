import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: "Memory Footprint", value: "Low", suffix: "RAM" },
  { label: "CPU Overhead", value: "Minimal", suffix: "" },
  { label: "Unified Surfaces", value: "3", suffix: "Layers" },
  { label: "Built For", value: "Orgs", suffix: "Scale" }
];

export default function Stats() {
  return (
    <section className="py-12 border-y border-white/5 bg-black/20 relative z-20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/5">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center justify-center text-center px-4"
            >
              <div className="flex items-baseline gap-2">
                <span className="text-3xl md:text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="text-base font-mono text-primary">{stat.suffix}</span>
                )}
              </div>
              <span className="text-sm text-muted-foreground uppercase tracking-widest font-medium mt-2">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
