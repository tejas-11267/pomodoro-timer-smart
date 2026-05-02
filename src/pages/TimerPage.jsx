import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useSound } from '../hooks/useSound';
import MotivationalQuote from '../components/MotivationalQuote';
import { FiPlay, FiPause, FiRotateCcw } from 'react-icons/fi';

function formatDisplay(s) {
  return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
}

export default function TimerPage() {
  const { state, dispatch } = useApp();
  const { playClick, playChime, playBreakChime } = useSound();
  const intervalRef = useRef(null);
  const prevPhase = useRef(state.currentPhase);

  const total = state.timerConfig ? (state.currentPhase==='focus' ? state.timerConfig.focusTime : state.timerConfig.breakTime) : 1;
  const progress = state.timeRemaining / total;
  const C = 2 * Math.PI * 140;
  const offset = C * (1 - progress);
  const running = state.timerState==='focus' || state.timerState==='break';
  const isFocus = state.currentPhase==='focus';
  const color = isFocus ? (state.timerConfig?.color||'#f5c5a3') : '#f2a7b3';

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => dispatch({ type:'TICK' }), 1000);
    } else { clearInterval(intervalRef.current); }
    return () => clearInterval(intervalRef.current);
  }, [state.timerState, dispatch]);

  useEffect(() => {
    if (prevPhase.current !== state.currentPhase) {
      if (state.currentPhase==='break') {
        if (state.soundEnabled) playBreakChime();
        setTimeout(() => dispatch({ type:'SET_PAGE', payload:'relax' }), 800);
      } else if (prevPhase.current==='break') {
        if (state.soundEnabled) playChime();
      }
      prevPhase.current = state.currentPhase;
    }
  }, [state.currentPhase, state.soundEnabled]);

  if (!state.timerConfig) return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4 relative z-10">
      <div className="text-center">
        <p className="text-warm-400 text-lg mb-4">No timer selected</p>
        <button className="btn-primary" onClick={() => dispatch({type:'SET_PAGE',payload:'dashboard'})}>Choose a preset</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-20 pb-8 px-4 relative z-10 flex flex-col items-center justify-center">
      <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} className="flex flex-col items-center">
        <motion.div key={state.currentPhase} initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} className="mb-6 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium"
            style={{background:isFocus?'rgba(245,197,163,0.1)':'rgba(242,167,179,0.1)', color:isFocus?'#f5c5a3':'#f2a7b3', border:`1px solid ${isFocus?'rgba(245,197,163,0.2)':'rgba(242,167,179,0.2)'}`}}>
            {isFocus ? '🎯 Focus Time' : '☕ Break Time'}
          </span>
          <p className="text-warm-500 text-sm mt-2">{state.timerConfig.name}</p>
        </motion.div>

        <div className="relative w-80 h-80 flex items-center justify-center">
          {running && <div className="absolute inset-0 rounded-full pulse-ring" style={{border:`2px solid ${color}20`}} />}
          <svg className="timer-ring absolute inset-0" width="320" height="320" viewBox="0 0 320 320">
            <circle className="timer-ring-bg" cx="160" cy="160" r="140" strokeWidth="6" />
            <circle className="timer-ring-progress" cx="160" cy="160" r="140" strokeWidth="6" stroke={color} strokeDasharray={C} strokeDashoffset={offset} style={{filter:`drop-shadow(0 0 8px ${color}40)`}} />
          </svg>
          <div className="relative z-10 text-center">
            <p className="font-mono text-6xl font-bold text-warm-100" style={{textShadow:`0 0 30px ${color}30`}}>{formatDisplay(state.timeRemaining)}</p>
            <p className="text-warm-500 text-sm mt-2">Session {state.sessionsCompleted + 1}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-8">
          <motion.button whileHover={{scale:1.1}} whileTap={{scale:0.9}} onClick={() => {playClick(); dispatch({type:'RESET_TIMER'});}}
            className="w-12 h-12 rounded-xl glass flex items-center justify-center text-warm-400 hover:text-warm-200" id="timer-reset"><FiRotateCcw size={18}/></motion.button>
          <motion.button whileHover={{scale:1.05}} whileTap={{scale:0.95}} id="timer-play-pause"
            onClick={() => {playClick(); if(state.timerState==='idle') dispatch({type:'START_TIMER'}); else if(running) dispatch({type:'PAUSE_TIMER'}); else dispatch({type:'RESUME_TIMER'});}}
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-dark-900" style={{background:`linear-gradient(135deg,${color},${isFocus?'#f2a7b3':'#f5c5a3'})`, boxShadow:`0 8px 30px ${color}30`}}>
            {running ? <FiPause size={24}/> : <FiPlay size={24} className="ml-0.5"/>}
          </motion.button>
        </div>

        <div className="mt-8"><MotivationalQuote /></div>

        {state.timerState==='idle' && (
          <button onClick={() => {playClick(); dispatch({type:'SET_PAGE',payload:'dashboard'});}} className="mt-6 text-warm-500 text-sm hover:text-warm-300 underline underline-offset-2">← Change preset</button>
        )}
      </motion.div>
    </div>
  );
}
