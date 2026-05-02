import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';

export default function FocusLock() {
  const { state } = useApp();

  return (
    <AnimatePresence>
      {state.focusLocked && state.timerState === 'focus' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="focus-lock-overlay flex items-start justify-center pt-24"
          style={{ pointerEvents: 'none' }}
        >
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            className="glass-card px-6 py-3 flex items-center gap-3"
            style={{ pointerEvents: 'auto' }}
          >
            <span className="text-lg">🔒</span>
            <span className="text-warm-300 font-medium text-sm">Stay focused</span>
            <div className="w-2 h-2 rounded-full bg-warm-400 animate-pulse" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
