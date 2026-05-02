import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useSound } from '../hooks/useSound';
import { FiMail, FiLock, FiUser, FiArrowRight } from 'react-icons/fi';

export default function AuthPage() {
  const { dispatch } = useApp();
  const { playClick, playChime } = useSound();
  const [step, setStep] = useState('login'); // login, signup, username
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  const handleAuth = (e) => {
    e.preventDefault();
    setError('');
    if (!email.includes('@') || password.length < 3) {
      setError('Please enter a valid email and password (3+ chars)');
      return;
    }
    playClick();
    if (step === 'login') {
      // Mock login — go straight to app
      dispatch({ type: 'LOGIN', payload: { email, username: email.split('@')[0] } });
      playChime();
    } else {
      setStep('username');
    }
  };

  const handleUsername = (e) => {
    e.preventDefault();
    if (username.length < 2) {
      setError('Username must be at least 2 characters');
      return;
    }
    playChime();
    dispatch({ type: 'LOGIN', payload: { email, username } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <motion.div
            className="text-6xl mb-4 inline-block"
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 4 }}
          >
            🍅
          </motion.div>
          <h1 className="font-display text-4xl font-bold text-warm-200 mb-2">
            FocusFlow
          </h1>
          <p className="text-warm-500 text-sm">
            Your AI-powered productivity companion
          </p>
        </motion.div>

        {/* Card */}
        <div className="glass-card p-8">
          <AnimatePresence mode="wait">
            {step !== 'username' ? (
              <motion.form
                key="auth-form"
                initial={{ opacity: 0, x: step === 'signup' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleAuth}
                className="space-y-5"
              >
                <h2 className="font-display text-xl font-semibold text-warm-200 text-center">
                  {step === 'login' ? 'Welcome Back' : 'Create Account'}
                </h2>

                <div className="relative">
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-500" size={16} />
                  <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-glass pl-11"
                    id="auth-email"
                  />
                </div>

                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-500" size={16} />
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-glass pl-11"
                    id="auth-password"
                  />
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-rose-400 text-sm text-center"
                  >
                    {error}
                  </motion.p>
                )}

                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2" id="auth-submit">
                  {step === 'login' ? 'Sign In' : 'Sign Up'}
                  <FiArrowRight size={16} />
                </button>

                <p className="text-center text-warm-500 text-sm">
                  {step === 'login' ? "Don't have an account? " : 'Already have an account? '}
                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      setStep(step === 'login' ? 'signup' : 'login');
                      setError('');
                    }}
                    className="text-warm-300 hover:text-warm-200 underline underline-offset-2 transition-colors"
                  >
                    {step === 'login' ? 'Sign Up' : 'Sign In'}
                  </button>
                </p>
              </motion.form>
            ) : (
              <motion.form
                key="username-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleUsername}
                className="space-y-5"
              >
                <h2 className="font-display text-xl font-semibold text-warm-200 text-center">
                  Choose a Username
                </h2>
                <p className="text-warm-500 text-sm text-center">
                  How should we call you?
                </p>

                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-500" size={16} />
                  <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="input-glass pl-11"
                    id="auth-username"
                    autoFocus
                  />
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-rose-400 text-sm text-center"
                  >
                    {error}
                  </motion.p>
                )}

                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2" id="username-submit">
                  Let's Go
                  <FiArrowRight size={16} />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
