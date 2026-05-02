import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import ParticleSphere from './components/ParticleSphere';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import FocusLock from './components/FocusLock';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import TimerPage from './pages/TimerPage';
import CustomMode from './pages/CustomMode';
import RelaxationHub from './pages/RelaxationHub';
import SocialPage from './pages/SocialPage';
import SettingsPage from './pages/SettingsPage';

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

function Router() {
  const { state } = useApp();

  const pages = {
    auth: AuthPage,
    dashboard: Dashboard,
    timer: TimerPage,
    custom: CustomMode,
    relax: RelaxationHub,
    social: SocialPage,
    settings: SettingsPage,
  };

  const Page = pages[state.currentPage] || (state.isAuthenticated ? Dashboard : AuthPage);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={state.currentPage}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <Page />
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AppProvider>
      <div className="relative min-h-screen">
        <AmbientBackground />
        <ParticleSphere />
        <Navbar />
        <FocusLock />
        <Router />
      </div>
    </AppProvider>
  );
}
