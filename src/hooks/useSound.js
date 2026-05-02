import { useCallback, useRef } from 'react';

export function useSound() {
  const audioCtxRef = useRef(null);

  const getCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtxRef.current;
  }, []);

  const playTone = useCallback((frequency = 520, duration = 0.15, type = 'sine', volume = 0.12) => {
    try {
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio not supported
    }
  }, [getCtx]);

  const playClick = useCallback(() => {
    playTone(800, 0.06, 'sine', 0.08);
  }, [playTone]);

  const playChime = useCallback(() => {
    playTone(660, 0.3, 'sine', 0.1);
    setTimeout(() => playTone(880, 0.4, 'sine', 0.08), 150);
    setTimeout(() => playTone(1100, 0.5, 'sine', 0.06), 350);
  }, [playTone]);

  const playBreakChime = useCallback(() => {
    playTone(440, 0.3, 'sine', 0.1);
    setTimeout(() => playTone(550, 0.3, 'sine', 0.1), 200);
    setTimeout(() => playTone(660, 0.5, 'sine', 0.1), 400);
    setTimeout(() => playTone(880, 0.6, 'sine', 0.08), 650);
  }, [playTone]);

  const playComplete = useCallback(() => {
    [0, 100, 200, 300, 400].forEach((delay, i) => {
      setTimeout(() => playTone(440 + i * 110, 0.2, 'sine', 0.08), delay);
    });
  }, [playTone]);

  return { playClick, playChime, playBreakChime, playComplete, playTone };
}
