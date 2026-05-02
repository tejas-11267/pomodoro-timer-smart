import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useSound } from '../hooks/useSound';
import { AI_KEYWORD_MAP } from '../data/presets';
import { FiZap, FiArrowLeft } from 'react-icons/fi';

export default function CustomMode() {
  const { dispatch } = useApp();
  const { playClick, playChime } = useSound();
  const [name, setName] = useState('');
  const [useAI, setUseAI] = useState(false);
  const [description, setDescription] = useState('');
  const [focusMin, setFocusMin] = useState(25);
  const [breakMin, setBreakMin] = useState(5);
  const [unit, setUnit] = useState('min');
  const [aiSuggestion, setAiSuggestion] = useState(null);

  const generateAI = () => {
    const desc = description.toLowerCase();
    let match = null;
    for (const [keyword, config] of Object.entries(AI_KEYWORD_MAP)) {
      if (desc.includes(keyword)) { match = config; break; }
    }
    if (!match) match = { focus: 25, break: 5, unit: 'min' };
    setFocusMin(match.focus);
    setBreakMin(match.break);
    setUnit(match.unit);
    setAiSuggestion(match);
    playChime();
  };

  const save = () => {
    if (!name.trim()) return;
    const mult = unit === 'min' ? 60 : 1;
    const preset = { name, focusTime: focusMin * mult, breakTime: breakMin * mult };
    dispatch({ type: 'SAVE_CUSTOM_PRESET', payload: preset });
    dispatch({ type: 'SET_TIMER_CONFIG', payload: { ...preset, color: '#c47882' } });
    dispatch({ type: 'SET_PAGE', payload: 'timer' });
    playChime();
  };

  return (
    <div className="min-h-screen pt-20 pb-8 px-4 relative z-10 flex items-center justify-center">
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="w-full max-w-lg">
        <button onClick={() => { playClick(); dispatch({type:'SET_PAGE',payload:'dashboard'}); }} className="flex items-center gap-2 text-warm-500 hover:text-warm-300 mb-6 text-sm transition-colors">
          <FiArrowLeft size={16}/> Back to Dashboard
        </button>

        <div className="glass-card p-8">
          <h2 className="font-display text-2xl font-bold text-warm-200 mb-6 flex items-center gap-2">
            <span>✨</span> Custom Timer
          </h2>

          <div className="space-y-5">
            <div>
              <label className="text-warm-400 text-sm mb-2 block">Timer Name</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="My focus session" className="input-glass" id="custom-name" />
            </div>

            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={useAI} onChange={e => setUseAI(e.target.checked)} className="checkbox-warm" />
              <span className="text-warm-300 text-sm font-medium">Let AI generate timer</span>
              <FiZap size={14} className="text-peach-400" />
            </label>

            {useAI && (
              <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} className="space-y-4">
                <div>
                  <label className="text-warm-400 text-sm mb-2 block">Describe your activity</label>
                  <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="e.g. I need to study for my exam..." className="input-glass min-h-[80px] resize-none" id="custom-desc" />
                </div>
                <button onClick={generateAI} className="btn-primary w-full flex items-center justify-center gap-2" id="ai-generate">
                  <FiZap size={16}/> Generate with AI
                </button>
                {aiSuggestion && (
                  <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="p-4 rounded-xl bg-warm-300/5 border border-warm-300/10">
                    <p className="text-warm-300 text-sm font-medium">🤖 AI suggests: {focusMin}{unit} focus / {breakMin}{unit} break</p>
                    <p className="text-warm-500 text-xs mt-1">You can edit below</p>
                  </motion.div>
                )}
              </motion.div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-warm-400 text-sm mb-2 block">Focus ({unit})</label>
                <input type="number" value={focusMin} onChange={e => setFocusMin(+e.target.value)} className="input-glass text-center" min="1" id="custom-focus" />
              </div>
              <div>
                <label className="text-warm-400 text-sm mb-2 block">Break ({unit})</label>
                <input type="number" value={breakMin} onChange={e => setBreakMin(+e.target.value)} className="input-glass text-center" min="1" id="custom-break" />
              </div>
            </div>

            <div className="flex gap-3">
              {['min','sec'].map(u => (
                <button key={u} onClick={() => setUnit(u)} className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${unit===u ? 'bg-warm-300/15 text-warm-300 border border-warm-300/20' : 'glass text-warm-500 hover:text-warm-300'}`}>{u === 'min' ? 'Minutes' : 'Seconds'}</button>
              ))}
            </div>

            <button onClick={save} className="btn-primary w-full" id="custom-save">Save & Start</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
