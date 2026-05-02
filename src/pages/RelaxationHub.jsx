import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useSound } from '../hooks/useSound';
import BreathingBubble from '../games/BreathingBubble';
import MemoryGame from '../games/MemoryGame';
import ZenGarden from '../games/ZenGarden';
import MusicTab from './MusicTab';

const tabs = [
  { id: 'play', label: '🎮 Play', icon: '🎮' },
  { id: 'relax', label: '🌿 Relax', icon: '🌿' },
  { id: 'music', label: '🎧 Music', icon: '🎧' },
];

export default function RelaxationHub() {
  const { state, dispatch } = useApp();
  const { playClick } = useSound();
  const [activeTab, setActiveTab] = useState('play');
  const [activeGame, setActiveGame] = useState(null);

  return (
    <div className="min-h-screen pt-20 pb-8 px-4 relative z-10">
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.p initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} transition={{delay:0.1}} className="text-3xl mb-2">😌</motion.p>
          <h1 className="font-display text-2xl font-bold text-warm-200 mb-1">You earned this break</h1>
          <p className="text-warm-500 text-sm">Take a moment to recharge</p>
          {state.timerState === 'break' && (
            <button onClick={() => {playClick(); dispatch({type:'SET_PAGE',payload:'timer'});}} className="mt-3 text-warm-500 text-xs hover:text-warm-300 underline underline-offset-2">Back to Timer</button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => {playClick(); setActiveTab(tab.id); setActiveGame(null);}}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab===tab.id ? 'tab-active' : 'glass text-warm-500 hover:text-warm-300'}`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'play' && (
            <motion.div key="play" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
              {!activeGame ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                  <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={() => setActiveGame('breathing')}
                    className="glass-card p-8 text-center group">
                    <span className="text-4xl block mb-3">🫧</span>
                    <h3 className="font-display font-semibold text-warm-200 mb-1">Breathing Bubble</h3>
                    <p className="text-warm-500 text-sm">Guided breathing exercise</p>
                  </motion.button>
                  <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={() => setActiveGame('memory')}
                    className="glass-card p-8 text-center group">
                    <span className="text-4xl block mb-3">🃏</span>
                    <h3 className="font-display font-semibold text-warm-200 mb-1">Memory Cards</h3>
                    <p className="text-warm-500 text-sm">Relaxing card matching</p>
                  </motion.button>
                </div>
              ) : (
                <div>
                  <button onClick={() => setActiveGame(null)} className="text-warm-500 text-sm hover:text-warm-300 mb-4 underline underline-offset-2">← Back to games</button>
                  {activeGame === 'breathing' && <BreathingBubble />}
                  {activeGame === 'memory' && <MemoryGame />}
                </div>
              )}
            </motion.div>
          )}
          {activeTab === 'relax' && (
            <motion.div key="relax" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
              <ZenGarden />
            </motion.div>
          )}
          {activeTab === 'music' && (
            <motion.div key="music" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
              <MusicTab />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
