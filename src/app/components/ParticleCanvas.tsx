"use client";

import { useEffect, useRef } from "react";

interface ParticleConfig {
  maxParticles: number;
  spawnRate: number;
  particleSize: { min: number; max: number };
  particleLife: number;
  color: string;
}

const defaultConfig: ParticleConfig = {
  maxParticles: 200,
  spawnRate: 5,
  particleSize: { min: 0.5, max: 1.5 },
  particleLife: 60,
  color: "#FFD700",
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
}

export function ParticleCanvas({ config: userConfig }: { config?: Partial<ParticleConfig> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const config = { ...defaultConfig, ...userConfig };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = (x: number, y: number) => {
      for (let i = 0; i < config.spawnRate; i++) {
        if (particles.length < config.maxParticles) {
          particles.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            size: Math.random() * (config.particleSize.max - config.particleSize.min) + config.particleSize.min,
            life: config.particleLife,
          });
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life--;

        if (p.life <= 0) return false;

        const alpha = p.life / config.particleLife;
        ctx.fillStyle = config.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        return true;
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    const handleMouseMove = (e: MouseEvent) => {
      spawn(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) {
        spawn(touch.clientX, touch.clientY);
      }
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("touchmove", handleTouchMove);
    };
  }, [config.color, config.maxParticles, config.particleLife, config.particleSize.max, config.particleSize.min, config.spawnRate]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-auto"
    />
  );
}
