import React from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-white/10 bg-black pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/5">
          <div className="flex flex-col gap-3 max-w-md">
            <img
              src="/smai-logo.png"
              alt="SMAI"
              className="h-10 object-contain opacity-90"
            />
            <p className="text-xs font-mono text-muted-foreground leading-relaxed">
              Visibility in Every Byte. Built at NSCS, Algeria.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-muted-foreground hover:text-white hover:bg-white/5"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-muted-foreground hover:text-white hover:bg-white/5"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-muted-foreground hover:text-white hover:bg-white/5"
              aria-label="Contact"
            >
              <Mail className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} SMAI Project Team. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
