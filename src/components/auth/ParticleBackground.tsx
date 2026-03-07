"use client";

import { useEffect, useRef } from "react";

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const particles: {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      life: number;
      maxLife: number;
      hue: number;
    }[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticle = (isInitial = false) => {
      // Distribution: More concentrated in the center, tapering off to the sides
      const centerX = canvas.width / 2;
      // Normal distribution approximation for x
      const randX = (Math.random() + Math.random() + Math.random()) / 3;
      const x = centerX + (randX - 0.5) * canvas.width;

      const y = isInitial ? Math.random() * canvas.height : canvas.height + 10;

      const size = Math.random() * 3 + 1.5; // Slightly larger for better visibility
      const speedY = Math.random() * 1.5 + 0.5;
      const speedX = (Math.random() - 0.5) * 0.5; // Gentle horizontal drift
      const maxLife = Math.random() * 300 + 150; // Long life so they reach higher

      // Warm hues: Fire/Amber (Orange, Yellow, slightly Red)
      // Range: 15 to 45 (Orange-Red to Golden Yellow)
      const hue = Math.random() * 30 + 15;

      particles.push({
        x,
        y,
        size,
        speedY,
        speedX,
        life: isInitial ? Math.random() * 100 : 0,
        maxLife,
        hue
      });
    };

    const drawParticles = () => {
      // Clear with slight trailing for smooth glowing effect
      // slate-50 is approx 248, 250, 252
      ctx.fillStyle = "rgba(248, 250, 252, 0.3)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add a subtle warm, hopeful glow at the bottom center
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height, 0,
        canvas.width / 2, canvas.height, canvas.height * 0.7
      );
      gradient.addColorStop(0, "rgba(251, 146, 60, 0.05)"); // orange-400
      gradient.addColorStop(1, "rgba(248, 250, 252, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Randomly spawn new embers
      if (Math.random() < 0.4) {
        createParticle();
        if (Math.random() < 0.5) createParticle(); // Sometimes spawn two
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speedY;
        p.x += p.speedX;
        p.life++;

        // Sway slightly like rising heat
        p.x += Math.sin(p.life * 0.03) * 0.4;

        // Life goes from 0 to maxLife
        const lifeRatio = p.life / p.maxLife;

        // Fade in quickly, fade out gracefully
        let opacity = 0;
        if (lifeRatio < 0.1) {
          opacity = lifeRatio * 10;
        } else {
          opacity = 1 - ((lifeRatio - 0.1) / 0.9);
        }

        // As it cools (goes up), it gets slightly redder and darker
        const currentHue = p.hue - (lifeRatio * 15);
        const l = 60 - (lifeRatio * 20); // Lightness drops from 60% to 40%
        const color = `hsla(${currentHue}, 100%, ${l}%, ${opacity * 0.8})`;

        ctx.beginPath();
        // Shrink slightly as it burns out
        ctx.arc(p.x, p.y, p.size * (1 - lifeRatio * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = color;

        // Add a gentle blur glow to the embers to make them "hot"
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;

        ctx.fill();

        // Reset shadow for next operations
        ctx.shadowBlur = 0;

        // Remove if dead
        if (p.life >= p.maxLife || p.y < -50) {
          particles.splice(i, 1);
          i--;
        }
      }

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Initial particle burst so the screen isn't empty on load
    for (let i = 0; i < 40; i++) {
      createParticle(true);
    }

    drawParticles();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
