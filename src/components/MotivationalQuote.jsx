import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getRandomQuote } from '../data/quotes';

export default function MotivationalQuote() {
  const [current, setCurrent] = useState(() => getRandomQuote());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => getRandomQuote(prev.index));
    }, 10 * 60 * 1000); // every 10 minutes
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.p
        key={current.index}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.6 }}
        className="text-warm-400 text-sm font-light italic text-center max-w-xs"
      >
        "{current.quote}"
      </motion.p>
    </AnimatePresence>
  );
}
