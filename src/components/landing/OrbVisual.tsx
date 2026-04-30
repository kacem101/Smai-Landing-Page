import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Orb3D = lazy(() => import('./Orb3D'));

class OrbErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    // Swallow — fallback rendered
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

const StaticOrb = () => (
  <motion.img
    src="/orb.png"
    alt="SMAI Core"
    className="w-3/4 h-3/4 object-contain mix-blend-screen drop-shadow-[0_0_50px_rgba(124,58,237,0.6)]"
    animate={{
      y: [0, -15, 0],
      rotate: [0, 5, -5, 0],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
);

export default function OrbVisual() {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setSupported(detectWebGL());
  }, []);

  if (supported === null) {
    return <div className="w-full h-full" />;
  }

  if (!supported) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <StaticOrb />
      </div>
    );
  }

  return (
    <OrbErrorBoundary
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <StaticOrb />
        </div>
      }
    >
      <Suspense fallback={<div className="w-full h-full" />}>
        <Orb3D />
      </Suspense>
    </OrbErrorBoundary>
  );
}
