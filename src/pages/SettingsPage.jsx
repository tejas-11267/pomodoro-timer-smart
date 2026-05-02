import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useSound } from '../hooks/useSound';
import { ENVIRONMENTS } from '../data/presets';
import { FiVolume2, FiVolumeX, FiTrash2 } from 'react-icons/fi';

export default function SettingsPage() {
  const { state, dispatch } = useApp();
  const { playClick } = useSound();

  return (
    <div className="min-h-screen pt-20 pb-8 px-4 relative z-10">
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="max-w-2xl mx-auto">
        <h1 className="font-display text-3xl font-bold text-warm-200 mb-2">Settings</h1>
        <p className="text-warm-500 mb-8">Customize your experience</p>

        {/* Environment Theme */}
        <div className="glass-card p-6 mb-6">
          <h2 className="font-display text-lg font-semibold text-warm-200 mb-4">🌍 Virtual Environment</h2>
          <div className="grid grid-cols-3 gap-3">
            {ENVIRONMENTS.map(env => (
              <motion.button key={env.id} whileHover={{scale:1.03}} whileTap={{scale:0.97}} onClick={() => {playClick(); dispatch({type:'SET_ENVIRONMENT',payload:env.id});}}
                className={`p-4 rounded-xl text-center transition-all ${state.environment===env.id ? 'glow-border-peach bg-warm-300/10' : 'glass hover:bg-warm-300/5'}`} id={`env-${env.id}`}>
                <span className="text-2xl block mb-2">{env.icon}</span>
                <p className="text-warm-300 text-sm font-medium">{env.name}</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Sound */}
        <div className="glass-card p-6 mb-6">
          <h2 className="font-display text-lg font-semibold text-warm-200 mb-4">🔊 Sound Effects</h2>
          <button onClick={() => {playClick(); dispatch({type:'TOGGLE_SOUND'});}}
            className={`flex items-center gap-3 w-full p-4 rounded-xl transition-all ${state.soundEnabled?'bg-warm-300/10 border border-warm-300/20':'glass'}`} id="toggle-sound">
            {state.soundEnabled ? <FiVolume2 size={20} className="text-warm-300"/> : <FiVolumeX size={20} className="text-warm-500"/>}
            <span className={state.soundEnabled?'text-warm-200':'text-warm-500'}>{state.soundEnabled?'Sound On':'Sound Off'}</span>
          </button>
        </div>

        {/* Reset */}
        <div className="glass-card p-6">
          <h2 className="font-display text-lg font-semibold text-warm-200 mb-4">⚠️ Data</h2>
          <button onClick={() => {if(window.confirm('Reset all data?')){localStorage.clear(); dispatch({type:'LOGOUT'});}}}
            className="flex items-center gap-2 px-4 py-3 rounded-xl glass text-rose-400 hover:bg-rose-400/10 transition-all w-full" id="reset-data">
            <FiTrash2 size={16}/> Reset All Data
          </button>
        </div>
      </motion.div>
    </div>
  );
}
