import React from 'react';
import { motion } from 'framer-motion';

export default function DashboardPreview() {
  return (
    <section className="py-32 relative z-20 overflow-hidden">
      {/* Glow behind image */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[500px] bg-primary/20 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Command & Control.</h2>
          <p className="text-lg text-muted-foreground">
            A single pane of glass built for Security Administrators and IT Support. Filter noise, trace anomalies, and respond to threats with unparalleled context.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-xl border border-white/10 bg-black/50 p-2 md:p-4 backdrop-blur-md shadow-2xl overflow-hidden"
        >
          {/* Mac-like window controls */}
          <div className="flex items-center gap-2 mb-4 px-2">
            <div className="w-3 h-3 rounded-full bg-white/10" />
            <div className="w-3 h-3 rounded-full bg-white/10" />
            <div className="w-3 h-3 rounded-full bg-white/10" />
            <div className="ml-4 font-mono text-xs text-white/30">smai-dashboard-v2.4.1 // SECURE</div>
          </div>
          
          <div className="relative rounded-lg overflow-hidden border border-white/5">
            <img 
              src="/dash-mockup.png" 
              alt="SMAI Dashboard Interface" 
              className="w-full h-auto"
            />
            
            {/* Overlay scanlines on image */}
            <div className="absolute inset-0 pointer-events-none scanlines opacity-30 mix-blend-overlay" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            <div className="rounded-xl overflow-hidden border border-white/10 relative">
              <img src="/network-graph.png" alt="Network Topology" className="w-full h-64 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h4 className="font-display font-semibold text-lg text-white mb-1">Topology Mapping</h4>
                <p className="text-xs font-mono text-cyan-400">Real-time node interaction visualization</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center gap-6 p-8 rounded-xl bg-white/[0.02] border border-white/5"
          >
            <h3 className="text-2xl font-display font-semibold">Built for Scale</h3>
            <ul className="space-y-6">
              <li>
                <h4 className="text-primary font-mono text-sm mb-1">01. ORGANIZATIONAL HIERARCHY</h4>
                <p className="text-sm text-muted-foreground">Designed for companies, organizations, universities, and government agencies — structured around departments, campuses, and divisions.</p>
              </li>
              <li>
                <h4 className="text-primary font-mono text-sm mb-1">02. ROLE-BASED ACCESS</h4>
                <p className="text-sm text-muted-foreground">Granular permissions separating IT Support (monitoring/troubleshooting) from Security Admins (threat containment).</p>
              </li>
              <li>
                <h4 className="text-primary font-mono text-sm mb-1">03. COMPLIANCE READY</h4>
                <p className="text-sm text-muted-foreground">Detailed audit logs and forensic data export for incident response and regulatory reporting.</p>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
