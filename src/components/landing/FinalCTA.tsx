import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

export default function FinalCTA() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:3001/api/pilot-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.toLowerCase().trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit request');
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
      console.error('Submission error:', err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="contact" className="relative z-20 py-32 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-primary/15 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-gradient-to-br from-black/80 via-black/60 to-black/80 backdrop-blur-xl p-8 md:p-14 relative overflow-hidden"
        >
          {/* Gradient border accent */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-primary font-mono text-xs tracking-widest uppercase mb-4 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              Get Early Access
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight mb-5">
              Ready to see <br className="md:hidden" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-cyan-400">
                every byte?
              </span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Join the early-access list. We’ll reach out as pilot deployments open
              for companies, institutions, and government agencies.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center gap-4 py-8 max-w-md mx-auto"
            >
              <div className="inline-flex w-14 h-14 items-center justify-center rounded-full bg-green-500/15 border border-green-500/30 text-green-400">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-display font-semibold text-xl text-white">
                Request received.
              </h3>
              <p className="text-sm text-muted-foreground text-center font-mono">
                [QUEUED] We’ll be in touch as the next pilot wave opens.
              </p>
            </motion.div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3"
              >
                <Input
                  type="text"
                  required
                  disabled={isLoading}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="bg-black/40 border-white/10 text-white placeholder:text-white/30 font-mono h-12 focus-visible:ring-primary/50 focus-visible:border-primary/50"
                />
                <Input
                  type="email"
                  required
                  disabled={isLoading}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@organisation.com"
                  className="bg-black/40 border-white/10 text-white placeholder:text-white/30 font-mono h-12 focus-visible:ring-primary/50 focus-visible:border-primary/50"
                />
                <Button
                  type="submit"
                  disabled={isLoading}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white font-mono text-sm tracking-wider h-12 shadow-[0_0_25px_rgba(124,58,237,0.4)] shrink-0 min-w-[180px]"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      REQUEST ACCESS
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 flex items-center justify-center gap-2 text-red-400 font-mono text-xs"
                >
                  <AlertCircle className="w-3 h-3" />
                  <span>[ERROR]: {error}</span>
                </motion.div>
              )}
            </div>
          )}

          <p className="mt-6 text-center text-xs text-white/40 font-mono">
            No spam. Just one message when your slot opens.
          </p>
        </motion.div>
      </div>
    </section>
  );
}