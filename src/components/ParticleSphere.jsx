import React, { useRef, useEffect, useCallback } from 'react';

export default function ParticleSphere() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animRef = useRef(null);

  const initParticles = useCallback((count = 350) => {
    const particles = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;
      particles.push({
        x: Math.cos(theta) * radius,
        y: y,
        z: Math.sin(theta) * radius,
        baseSize: 1.2 + Math.random() * 0.8,
      });
    }
    return particles;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const particles = initParticles();
    let angleX = 0;
    let angleY = 0;
    let autoRotation = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove);

    const sphereRadius = Math.min(canvas.width, canvas.height) * 0.18;
    const centerX = canvas.width * 0.85;
    const centerY = canvas.height * 0.5;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      autoRotation += 0.003;
      const targetAngleX = mouseRef.current.y * 0.4 + autoRotation * 0.5;
      const targetAngleY = mouseRef.current.x * 0.6 + autoRotation;
      angleX += (targetAngleX - angleX) * 0.03;
      angleY += (targetAngleY - angleY) * 0.03;

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const projected = particles.map((p) => {
        let x = p.x, y = p.y, z = p.z;

        // Rotate around Y axis
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;

        // Rotate around X axis
        const y1 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        const scale = 1 / (1 + z2 * 0.3);
        const px = centerX + x1 * sphereRadius * scale;
        const py = centerY + y1 * sphereRadius * scale;
        const depth = (z2 + 1) / 2;

        return { px, py, depth, size: p.baseSize * scale };
      });

      // Sort by depth for proper layering
      projected.sort((a, b) => a.depth - b.depth);

      projected.forEach((p) => {
        const alpha = 0.08 + p.depth * 0.45;
        const r = 245;
        const g = 180 + p.depth * 40;
        const b = 155 + p.depth * 25;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.fill();

        // Subtle glow on front particles
        if (p.depth > 0.7) {
          ctx.beginPath();
          ctx.arc(p.px, p.py, p.size * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.08})`;
          ctx.fill();
        }
      });

      animRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
}
