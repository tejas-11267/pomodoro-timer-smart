import React, { useRef, useEffect, useCallback, useState } from 'react';

export default function ZenGarden() {
  const canvasRef = useRef(null);
  const ripplesRef = useRef([]);
  const particlesRef = useRef([]);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();

    // Floating ambient particles
    particlesRef.current = Array.from({ length: 30 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: 1 + Math.random() * 2,
      alpha: 0.1 + Math.random() * 0.2,
    }));

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ripplesRef.current.push({ x, y, radius: 0, alpha: 0.5, maxRadius: 60 + Math.random() * 40 });
    };

    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('touchmove', (e) => {
      const t = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      ripplesRef.current.push({ x: t.clientX - rect.left, y: t.clientY - rect.top, radius: 0, alpha: 0.5, maxRadius: 60 + Math.random() * 40 });
    });

    const render = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      // Draw ambient particles
      particlesRef.current.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,197,163,${p.alpha})`;
        ctx.fill();
      });

      // Draw ripples
      ripplesRef.current = ripplesRef.current.filter(r => r.alpha > 0.01);
      ripplesRef.current.forEach(r => {
        r.radius += 1.2;
        r.alpha *= 0.97;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245,197,163,${r.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        // Inner ring
        if (r.radius > 10) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.6, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(242,167,179,${r.alpha * 0.5})`;
          ctx.stroke();
        }
      });

      animRef.current = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animRef.current);
      canvas.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <p className="text-warm-400 text-sm mb-4">Move your mouse or touch to create ripples</p>
      <div className="glass-card overflow-hidden w-full max-w-2xl" style={{ height: '400px' }}>
        <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" style={{ display: 'block' }} />
      </div>
      <p className="text-warm-600 text-xs mt-3 italic">Find your calm</p>
    </div>
  );
}
