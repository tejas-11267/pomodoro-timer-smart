import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useSound } from '../hooks/useSound';
import { PRESETS } from '../data/presets';
import { FiClock, FiZap, FiAward, FiPlay } from 'react-icons/fi';

function formatTime(seconds) {
  if (seconds >= 3600) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h}h ${m}m`;
  }
  const m = Math.floor(seconds / 60);
  return `${m}m`;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Dashboard() {
  const { state, dispatch } = useApp();
  const { playClick } = useSound();

  const startPreset = (preset) => {
    playClick();
    if (preset.id === 'custom') {
      dispatch({ type: 'SET_PAGE', payload: 'custom' });
      return;
    }
    dispatch({
      type: 'SET_TIMER_CONFIG',
      payload: {
        name: preset.name,
        focusTime: preset.focusTime,
        breakTime: preset.breakTime,
        color: preset.color,
      },
    });
    dispatch({ type: 'SET_PAGE', payload: 'timer' });
  };

  return (
    <div className="min-h-screen pt-20 pb-8 px-4 relative z-10">
      <motion.div
        className="max-w-4xl mx-auto"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Welcome */}
        <motion.div variants={item} className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-warm-200">
            Hello, <span className="glow-text-peach">{state.user?.username}</span> 👋
          </h1>
          <p className="text-warm-500 mt-2">Ready to crush your goals today?</p>
        </motion.div>

        {/* Stats Row */}
        <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="glass-card p-6 text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-warm-300/10 text-warm-300 mb-3">
              <FiClock size={20} />
            </div>
            <p className="font-display text-2xl font-bold text-warm-200">
              {formatTime(state.totalFocusTime)}
            </p>
            <p className="text-warm-500 text-sm mt-1">Focus Today</p>
          </div>

          <div className="glass-card p-6 text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-rose-300/10 text-rose-300 mb-3">
              <FiZap size={20} />
            </div>
            <p className="font-display text-2xl font-bold text-warm-200">
              {state.sessionsCompleted}
            </p>
            <p className="text-warm-500 text-sm mt-1">Sessions Done</p>
          </div>

          <div className="glass-card p-6 text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-peach-300/10 text-peach-300 mb-3">
              <FiAward size={20} />
            </div>
            <p className="font-display text-2xl font-bold text-warm-200">
              {state.sessionsCompleted >= 4 ? '🔥' : state.sessionsCompleted >= 2 ? '💪' : '🌱'}
            </p>
            <p className="text-warm-500 text-sm mt-1">
              {state.sessionsCompleted >= 4 ? 'On Fire!' : state.sessionsCompleted >= 2 ? 'Keep Going' : 'Getting Started'}
            </p>
          </div>
        </motion.div>

        {/* Quick Start */}
        <motion.div variants={item}>
          <h2 className="font-display text-xl font-semibold text-warm-300 mb-4">
            Quick Start
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRESETS.map((preset, i) => (
              <motion.button
                key={preset.id}
                variants={item}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => startPreset(preset)}
                className="glass-card p-5 text-left group"
                id={`preset-${preset.id}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{preset.icon}</span>
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center transition-all group-hover:scale-110"
                    style={{ background: `${preset.color}15` }}
                  >
                    <FiPlay size={14} style={{ color: preset.color }} />
                  </div>
                </div>
                <h3 className="font-display font-semibold text-warm-200 mb-1">
                  {preset.name}
                </h3>
                <p className="text-warm-500 text-sm">
                  {preset.description}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span
                    className="text-xs px-2 py-1 rounded-lg font-mono"
                    style={{ background: `${preset.color}12`, color: preset.color }}
                  >
                    {preset.focusTime >= 60 ? `${Math.floor(preset.focusTime / 60)}m` : `${preset.focusTime}s`}
                    {' / '}
                    {preset.breakTime >= 60 ? `${Math.floor(preset.breakTime / 60)}m` : `${preset.breakTime}s`}
                  </span>
                </div>
              </motion.button>
            ))}

            {/* Custom presets */}
            {state.customPresets.map((cp, i) => (
              <motion.button
                key={`custom-${i}`}
                variants={item}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playClick();
                  dispatch({
                    type: 'SET_TIMER_CONFIG',
                    payload: {
                      name: cp.name,
                      focusTime: cp.focusTime,
                      breakTime: cp.breakTime,
                      color: '#c47882',
                    },
                  });
                  dispatch({ type: 'SET_PAGE', payload: 'timer' });
                }}
                className="glass-card p-5 text-left group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">✨</span>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-rose-300/10 transition-all group-hover:scale-110">
                    <FiPlay size={14} className="text-rose-300" />
                  </div>
                </div>
                <h3 className="font-display font-semibold text-warm-200 mb-1">{cp.name}</h3>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs px-2 py-1 rounded-lg font-mono bg-rose-300/10 text-rose-300">
                    {cp.focusTime >= 60 ? `${Math.floor(cp.focusTime / 60)}m` : `${cp.focusTime}s`}
                    {' / '}
                    {cp.breakTime >= 60 ? `${Math.floor(cp.breakTime / 60)}m` : `${cp.breakTime}s`}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Recent Sessions */}
        {state.sessionLog.length > 0 && (
          <motion.div variants={item} className="mt-8">
            <h2 className="font-display text-xl font-semibold text-warm-300 mb-4">
              Recent Sessions
            </h2>
            <div className="space-y-2">
              {state.sessionLog.slice(-5).reverse().map((session, i) => (
                <div key={i} className="glass-card p-4 flex items-center justify-between !rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-warm-300/10 flex items-center justify-center text-sm">
                      ✅
                    </div>
                    <div>
                      <p className="text-warm-200 text-sm font-medium">{session.preset}</p>
                      <p className="text-warm-600 text-xs">
                        {new Date(session.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                  <span className="text-warm-400 text-sm font-mono">
                    {formatTime(session.duration)}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
