import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <img 
            src="/smai-logo.png" 
            alt="SMAI Logo" 
            className="h-10 object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <a href="#platform" className="text-muted-foreground hover:text-white transition-colors">Platform</a>
          <a href="#benefits" className="text-muted-foreground hover:text-white transition-colors">Why SMAI</a>
          <a href="#pillars" className="text-muted-foreground hover:text-white transition-colors">Architecture</a>
          <a href="#team" className="text-muted-foreground hover:text-white transition-colors">Team</a>
        </nav>

        <div className="flex items-center gap-4">
          <Button asChild className="bg-primary/90 hover:bg-primary text-primary-foreground font-mono text-xs tracking-wider shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all">
            <a href="#contact">REQUEST ACCESS</a>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
