import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';

function RainEffect() {
  const drops = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => ({
      left: `${Math.random() * 100}%`,
      height: `${15 + Math.random() * 25}px`,
      animationDuration: `${0.6 + Math.random() * 0.8}s`,
      animationDelay: `${Math.random() * 2}s`,
      opacity: 0.15 + Math.random() * 0.2,
    }));
  }, []);

  return (
    <>
      {drops.map((d, i) => (
        <div
          key={i}
          className="rain-drop"
          style={{
            left: d.left,
            height: d.height,
            animationDuration: d.animationDuration,
            animationDelay: d.animationDelay,
            opacity: d.opacity,
          }}
        />
      ))}
    </>
  );
}

function FireflyEffect() {
  const flies = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      left: `${10 + Math.random() * 80}%`,
      top: `${10 + Math.random() * 80}%`,
      animationDelay: `${Math.random() * 8}s`,
      animationDuration: `${6 + Math.random() * 6}s`,
    }));
  }, []);

  return (
    <>
      {flies.map((f, i) => (
        <div
          key={i}
          className="firefly"
          style={{
            left: f.left,
            top: f.top,
            animationDelay: f.animationDelay,
            animationDuration: f.animationDuration,
          }}
        />
      ))}
    </>
  );
}

function CafeDust() {
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 2 + Math.random() * 3,
      animationDuration: `${8 + Math.random() * 12}s`,
      animationDelay: `${Math.random() * 8}s`,
    }));
  }, []);

  return (
    <>
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: 'rgba(245, 197, 163, 0.15)',
            animation: `float ${p.animationDuration} ease-in-out ${p.animationDelay} infinite`,
          }}
        />
      ))}
    </>
  );
}

export default function AmbientBackground() {
  const { state } = useApp();

  const envClass = {
    rainy: 'theme-rainy',
    forest: 'theme-forest',
    cafe: 'theme-cafe',
  }[state.environment] || 'theme-rainy';

  return (
    <div className={`ambient-bg ${envClass}`}>
      {/* Ambient orbs */}
      <div
        className="ambient-orb"
        style={{
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(245,197,163,0.3) 0%, transparent 70%)',
          top: '-10%',
          left: '-5%',
        }}
      />
      <div
        className="ambient-orb"
        style={{
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(242,167,179,0.25) 0%, transparent 70%)',
          bottom: '-10%',
          right: '-5%',
          animationDelay: '3s',
        }}
      />
      <div
        className="ambient-orb"
        style={{
          width: '250px',
          height: '250px',
          background: 'radial-gradient(circle, rgba(212,165,116,0.2) 0%, transparent 70%)',
          top: '40%',
          left: '60%',
          animationDelay: '5s',
        }}
      />

      {/* Environment-specific effects */}
      {state.environment === 'rainy' && <RainEffect />}
      {state.environment === 'forest' && <FireflyEffect />}
      {state.environment === 'cafe' && <CafeDust />}
    </div>
  );
}
