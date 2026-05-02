import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const phases = [
  { name: 'Breathe in...', duration: 4000, scale: 1.4, color: 'rgba(245,197,163,0.3)' },
  { name: 'Hold...', duration: 2000, scale: 1.4, color: 'rgba(242,167,179,0.3)' },
  { name: 'Breathe out...', duration: 6000, scale: 1, color: 'rgba(212,165,116,0.2)' },
];

export default function BreathingBubble() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const phase = phases[phaseIdx];

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhaseIdx((prev) => (prev + 1) % phases.length);
    }, phase.duration);
    return () => clearTimeout(timer);
  }, [phaseIdx, phase.duration]);

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Outer glow */}
        <motion.div
          animate={{ scale: phase.scale, opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: phase.duration / 1000, ease: 'easeInOut' }}
          className="absolute w-64 h-64 rounded-full"
          style={{ background: `radial-gradient(circle, ${phase.color}, transparent 70%)` }}
        />

        {/* Main bubble */}
        <motion.div
          animate={{ scale: phase.scale }}
          transition={{ duration: phase.duration / 1000, ease: 'easeInOut' }}
          className="w-40 h-40 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, rgba(245,197,163,0.15), rgba(242,167,179,0.15))',
            border: '1px solid rgba(245,197,163,0.2)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 0 40px rgba(245,197,163,0.1), inset 0 0 40px rgba(245,197,163,0.05)',
          }}
        >
          <motion.div
            animate={{ scale: phase.scale * 0.5 }}
            transition={{ duration: phase.duration / 1000, ease: 'easeInOut' }}
            className="w-16 h-16 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(245,197,163,0.3), rgba(242,167,179,0.3))',
              boxShadow: '0 0 20px rgba(245,197,163,0.2)',
            }}
          />
        </motion.div>
      </div>

      {/* Phase text */}
      <AnimatePresence mode="wait">
        <motion.p
          key={phaseIdx}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mt-8 text-warm-300 font-display text-xl font-light"
        >
          {phase.name}
        </motion.p>
      </AnimatePresence>

      <p className="mt-3 text-warm-600 text-sm">
        Follow the bubble rhythm
      </p>
    </div>
  );
}
