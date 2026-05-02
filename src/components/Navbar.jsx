import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useSound } from '../hooks/useSound';
import { FiHome, FiClock, FiUsers, FiSettings, FiLogOut } from 'react-icons/fi';

const navItems = [
  { id: 'dashboard', icon: FiHome, label: 'Home' },
  { id: 'timer', icon: FiClock, label: 'Timer' },
  { id: 'social', icon: FiUsers, label: 'Social' },
  { id: 'settings', icon: FiSettings, label: 'Settings' },
];

export default function Navbar() {
  const { state, dispatch } = useApp();
  const { playClick } = useSound();

  if (!state.isAuthenticated) return null;

  const handleNav = (page) => {
    if (state.focusLocked && page !== 'timer') return;
    playClick();
    dispatch({ type: 'SET_PAGE', payload: page });
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
    >
      <div className="max-w-5xl mx-auto glass rounded-2xl px-4 py-2 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNav('dashboard')}
          className="flex items-center gap-2 group"
        >
          <span className="text-xl">🍅</span>
          <span className="font-display font-bold text-lg text-warm-300 hidden sm:block group-hover:text-warm-200 transition-colors">
            FocusFlow
          </span>
        </button>

        {/* Nav items */}
        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = state.currentPage === item.id;
            const isLocked = state.focusLocked && item.id !== 'timer';

            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                disabled={isLocked}
                className={`relative flex items-center gap-2 px-3 py-2 rounded-xl transition-all text-sm
                  ${isActive
                    ? 'text-warm-300'
                    : isLocked
                      ? 'text-warm-800 cursor-not-allowed'
                      : 'text-warm-500 hover:text-warm-300 hover:bg-warm-300/5'
                  }`}
              >
                <Icon size={18} />
                <span className="hidden md:block font-medium">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-xl border border-warm-300/20 bg-warm-300/5"
                    style={{ zIndex: -1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  />
                )}
                {isLocked && (
                  <span className="text-xs">🔒</span>
                )}
              </button>
            );
          })}
        </div>

        {/* User & Logout */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-warm-400 hidden sm:block">
            {state.user?.username}
          </span>
          <button
            onClick={() => {
              playClick();
              dispatch({ type: 'LOGOUT' });
            }}
            className="text-warm-600 hover:text-warm-400 transition-colors p-2 rounded-xl hover:bg-warm-300/5"
            title="Logout"
          >
            <FiLogOut size={16} />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
