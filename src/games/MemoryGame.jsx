import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

const EMOJIS = ['🌸','🌺','🍂','🌿','☀️','🌙','⭐','🦋'];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function createBoard() {
  const pairs = [...EMOJIS, ...EMOJIS];
  return shuffle(pairs).map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }));
}

export default function MemoryGame() {
  const [cards, setCards] = useState(createBoard);
  const [selected, setSelected] = useState([]);
  const [matches, setMatches] = useState(0);
  const [moves, setMoves] = useState(0);

  const handleFlip = useCallback((id) => {
    if (selected.length >= 2) return;
    const card = cards.find(c => c.id === id);
    if (!card || card.flipped || card.matched) return;

    const newCards = cards.map(c => c.id === id ? { ...c, flipped: true } : c);
    setCards(newCards);
    setSelected(prev => [...prev, id]);
  }, [cards, selected]);

  useEffect(() => {
    if (selected.length === 2) {
      setMoves(m => m + 1);
      const [a, b] = selected;
      const cardA = cards.find(c => c.id === a);
      const cardB = cards.find(c => c.id === b);

      if (cardA.emoji === cardB.emoji) {
        setTimeout(() => {
          setCards(prev => prev.map(c => (c.id === a || c.id === b) ? { ...c, matched: true } : c));
          setMatches(m => m + 1);
          setSelected([]);
        }, 500);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(c => (c.id === a || c.id === b) ? { ...c, flipped: false } : c));
          setSelected([]);
        }, 1000);
      }
    }
  }, [selected, cards]);

  const reset = () => {
    setCards(createBoard());
    setSelected([]);
    setMatches(0);
    setMoves(0);
  };

  const won = matches === EMOJIS.length;

  return (
    <div className="flex flex-col items-center py-8">
      <div className="flex items-center gap-6 mb-6">
        <span className="text-warm-400 text-sm">Moves: <span className="text-warm-200 font-mono">{moves}</span></span>
        <span className="text-warm-400 text-sm">Matches: <span className="text-warm-200 font-mono">{matches}/{EMOJIS.length}</span></span>
        <button onClick={reset} className="text-warm-500 text-sm hover:text-warm-300 underline underline-offset-2">Restart</button>
      </div>

      <div className="grid grid-cols-4 gap-3 max-w-sm">
        {cards.map(card => (
          <motion.button
            key={card.id}
            whileHover={{ scale: card.flipped || card.matched ? 1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleFlip(card.id)}
            className="card-flip w-16 h-16 sm:w-20 sm:h-20"
          >
            <div className={`card-flip-inner ${card.flipped || card.matched ? 'flipped' : ''}`}>
              <div className="card-flip-front glass" style={{ background: 'rgba(245,197,163,0.06)', border: '1px solid rgba(245,197,163,0.12)' }}>
                <span className="text-warm-500 text-lg">?</span>
              </div>
              <div className="card-flip-back" style={{
                background: card.matched ? 'rgba(245,197,163,0.15)' : 'rgba(242,167,179,0.1)',
                border: `1px solid ${card.matched ? 'rgba(245,197,163,0.3)' : 'rgba(242,167,179,0.2)'}`,
              }}>
                <span className="text-2xl">{card.emoji}</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {won && (
        <motion.div initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} className="mt-6 text-center">
          <p className="text-warm-200 font-display text-xl mb-1">🎉 You did it!</p>
          <p className="text-warm-500 text-sm">Completed in {moves} moves</p>
        </motion.div>
      )}
    </div>
  );
}
