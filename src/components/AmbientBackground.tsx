import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import {
  Cpu,
  Smartphone,
  BatteryCharging,
  Plug,
  Laptop,
  Monitor,
  Recycle,
  HardDrive,
  Headphones,
  Zap,
} from 'lucide-react';

interface FloatingParticle {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  xDrift: number;
  yDrift: number;
  colorClass: string;
}

const PARTICLES: FloatingParticle[] = [
  { id: 1, left: '6%', top: '18%', size: 6, duration: 7, delay: 0, xDrift: 48, yDrift: -95, colorClass: 'bg-emerald-400/55' },
  { id: 2, left: '14%', top: '62%', size: 4, duration: 9, delay: 0.8, xDrift: -42, yDrift: -110, colorClass: 'bg-lime-300/50' },
  { id: 3, left: '22%', top: '35%', size: 7, duration: 10, delay: 0.4, xDrift: 55, yDrift: -85, colorClass: 'bg-teal-400/45' },
  { id: 4, left: '31%', top: '78%', size: 5, duration: 8, delay: 1.2, xDrift: -36, yDrift: -105, colorClass: 'bg-emerald-300/50' },
  { id: 5, left: '42%', top: '24%', size: 4, duration: 9.5, delay: 1.8, xDrift: 44, yDrift: -90, colorClass: 'bg-lime-400/45' },
  { id: 6, left: '49%', top: '52%', size: 6, duration: 8.5, delay: 0.3, xDrift: -50, yDrift: -100, colorClass: 'bg-emerald-400/45' },
  { id: 7, left: '58%', top: '85%', size: 5, duration: 7.5, delay: 1.1, xDrift: 38, yDrift: -115, colorClass: 'bg-teal-300/50' },
  { id: 8, left: '66%', top: '14%', size: 6, duration: 10.5, delay: 1.5, xDrift: -45, yDrift: -80, colorClass: 'bg-lime-300/45' },
  { id: 9, left: '74%', top: '44%', size: 4, duration: 8, delay: 0.5, xDrift: 52, yDrift: -98, colorClass: 'bg-emerald-300/60' },
  { id: 10, left: '83%', top: '72%', size: 7, duration: 9.5, delay: 2.0, xDrift: -48, yDrift: -108, colorClass: 'bg-emerald-400/45' },
  { id: 11, left: '91%', top: '28%', size: 5, duration: 8.5, delay: 0.7, xDrift: -35, yDrift: -92, colorClass: 'bg-teal-400/50' },
  { id: 12, left: '95%', top: '58%', size: 4, duration: 10, delay: 1.4, xDrift: -44, yDrift: -102, colorClass: 'bg-lime-400/50' },
];

const METEOR_STREAKS = [
  { id: 1, top: '14%', delay: 0, duration: 3.2, repeatDelay: 2.8 },
  { id: 2, top: '42%', delay: 1.6, duration: 3.6, repeatDelay: 3.4 },
  { id: 3, top: '72%', delay: 3.0, duration: 3.4, repeatDelay: 3.0 },
];

interface FloatingEWasteItem {
  id: string;
  Icon: React.ComponentType<{ className?: string }>;
  left: string;
  top: string;
  sizeClass: string;
  colorClass: string;
  duration: number;
  delay: number;
  yDrift: number;
  xDrift: number;
  rotateRange: [number, number, number];
}

const EWASTE_ITEMS: FloatingEWasteItem[] = [
  {
    id: 'cpu',
    Icon: Cpu,
    left: '6%',
    top: '20%',
    sizeClass: 'w-8 h-8',
    colorClass: 'text-amber-400/45 border-amber-500/25 bg-amber-950/25',
    duration: 8.5,
    delay: 0,
    yDrift: -65,
    xDrift: 42,
    rotateRange: [-16, 18, -16],
  },
  {
    id: 'smartphone',
    Icon: Smartphone,
    left: '87%',
    top: '16%',
    sizeClass: 'w-7 h-7',
    colorClass: 'text-emerald-400/45 border-emerald-500/25 bg-emerald-950/25',
    duration: 9.5,
    delay: 0.6,
    yDrift: -75,
    xDrift: -48,
    rotateRange: [15, -18, 15],
  },
  {
    id: 'battery',
    Icon: BatteryCharging,
    left: '15%',
    top: '70%',
    sizeClass: 'w-8 h-8',
    colorClass: 'text-lime-400/45 border-lime-500/25 bg-lime-950/25',
    duration: 9,
    delay: 0.3,
    yDrift: -70,
    xDrift: 50,
    rotateRange: [-18, 14, -18],
  },
  {
    id: 'laptop',
    Icon: Laptop,
    left: '82%',
    top: '52%',
    sizeClass: 'w-9 h-9',
    colorClass: 'text-teal-300/40 border-teal-500/25 bg-teal-950/25',
    duration: 10.5,
    delay: 1.1,
    yDrift: -58,
    xDrift: -44,
    rotateRange: [-12, 14, -12],
  },
  {
    id: 'plug',
    Icon: Plug,
    left: '4%',
    top: '48%',
    sizeClass: 'w-7 h-7',
    colorClass: 'text-amber-300/45 border-amber-400/25 bg-amber-950/25',
    duration: 7.8,
    delay: 0.9,
    yDrift: -62,
    xDrift: 38,
    rotateRange: [18, -16, 18],
  },
  {
    id: 'monitor',
    Icon: Monitor,
    left: '90%',
    top: '78%',
    sizeClass: 'w-8 h-8',
    colorClass: 'text-emerald-300/40 border-emerald-400/25 bg-emerald-950/25',
    duration: 10,
    delay: 0.5,
    yDrift: -72,
    xDrift: -42,
    rotateRange: [-14, 15, -14],
  },
  {
    id: 'harddrive',
    Icon: HardDrive,
    left: '27%',
    top: '13%',
    sizeClass: 'w-7 h-7',
    colorClass: 'text-teal-400/40 border-teal-400/25 bg-teal-950/25',
    duration: 9.2,
    delay: 1.4,
    yDrift: -55,
    xDrift: 46,
    rotateRange: [14, -14, 14],
  },
  {
    id: 'headphones',
    Icon: Headphones,
    left: '72%',
    top: '30%',
    sizeClass: 'w-7 h-7',
    colorClass: 'text-lime-300/40 border-lime-400/25 bg-lime-950/25',
    duration: 8.8,
    delay: 0.8,
    yDrift: -64,
    xDrift: -38,
    rotateRange: [-15, 16, -15],
  },
  {
    id: 'zap',
    Icon: Zap,
    left: '40%',
    top: '82%',
    sizeClass: 'w-7 h-7',
    colorClass: 'text-amber-400/45 border-amber-500/25 bg-amber-950/25',
    duration: 7.5,
    delay: 1.2,
    yDrift: -78,
    xDrift: 34,
    rotateRange: [-12, 18, -12],
  },
  {
    id: 'recycle',
    Icon: Recycle,
    left: '66%',
    top: '85%',
    sizeClass: 'w-8 h-8',
    colorClass: 'text-emerald-300/45 border-emerald-400/25 bg-emerald-950/25',
    duration: 11,
    delay: 0.7,
    yDrift: -76,
    xDrift: -36,
    rotateRange: [0, 180, 360],
  },
];

export const AmbientBackground: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerX = useMotionValue(-500);
  const pointerY = useMotionValue(-500);

  const smoothX = useSpring(pointerX, { stiffness: 80, damping: 24, mass: 0.7 });
  const smoothY = useSpring(pointerY, { stiffness: 80, damping: 24, mass: 0.7 });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      pointerX.set(e.clientX - 200);
      pointerY.set(e.clientY - 200);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [pointerX, pointerY, shouldReduceMotion]);

  // Interactive Canvas Eco-Constellation Network
  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const mouse = { x: -9999, y: -9999 };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointer = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handlePointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handlePointer, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave);

    const nodeCount = Math.min(36, Math.max(20, Math.floor((width * height) / 42000)));
    const palette = ['rgba(52, 211, 153, 0.6)', 'rgba(163, 230, 53, 0.5)', 'rgba(45, 212, 191, 0.5)'];

    const nodes = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9 - 0.15,
      radius: 1.5 + Math.random() * 1.8,
      color: palette[idx % palette.length],
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        const mdx = mouse.x - n.x;
        const mdy = mouse.y - n.y;
        const mDist = Math.hypot(mdx, mdy);
        if (mDist < 170 && mDist > 1) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(110, 231, 183, ${(1 - mDist / 170) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          n.x += (mdx / mDist) * 0.25;
          n.y += (mdy / mDist) * 0.25;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = n.x - other.x;
          const dy = n.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - dist / 145) * 0.2})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handlePointer);
      window.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [shouldReduceMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* 1. Subtle Static Eco-Tech Grid Layer */}
      <div className="absolute inset-0 opacity-[0.14] bg-eco-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />

      {/* 2. Interactive Canvas Constellation Particle Network */}
      {!shouldReduceMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-85"
        />
      )}

      {/* 3. GPU-Friendly Radial Aurora Orbs (No expensive blur-3xl filter) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [-40, 50, -25, -40],
                y: [0, 40, -25, 0],
                scale: [1, 1.1, 0.95, 1],
              }
        }
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(circle, rgba(16,185,129,0.22) 0%, rgba(132,204,22,0.08) 45%, transparent 72%)',
        }}
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[560px] rounded-full will-change-transform"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -60, 40, 0],
                y: [0, -45, 30, 0],
                scale: [1, 1.12, 0.94, 1],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(circle, rgba(20,184,166,0.18) 0%, rgba(16,185,129,0.08) 45%, transparent 72%)',
        }}
        className="absolute bottom-[-12%] right-[-10%] w-[700px] h-[540px] rounded-full will-change-transform"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 50, -35, 0],
                y: [0, 40, -35, 0],
              }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(circle, rgba(163,230,53,0.16) 0%, rgba(16,185,129,0.06) 45%, transparent 72%)',
        }}
        className="absolute top-[35%] -left-36 w-[560px] h-[560px] rounded-full will-change-transform"
      />

      {/* 4. Interactive Cursor-Following Aurora Spotlight (Radial Gradient, zero blur pass) */}
      {!shouldReduceMotion && (
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            background: 'radial-gradient(circle, rgba(52,211,153,0.22) 0%, rgba(163,230,53,0.08) 42%, transparent 70%)',
          }}
          className="hidden md:block fixed top-0 left-0 w-[400px] h-[400px] rounded-full will-change-transform"
        />
      )}

      {/* 5. Circular Economy Orbital Radar Rings (Faster Counter-Rotating) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <motion.svg
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          viewBox="0 0 800 800"
          className="w-[920px] h-[920px] max-w-none text-emerald-400/35 will-change-transform"
          fill="none"
        >
          <circle cx="400" cy="400" r="360" stroke="currentColor" strokeWidth="1" strokeDasharray="8 14" />
          <circle cx="400" cy="400" r="270" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 10" />
        </motion.svg>

        <motion.svg
          animate={shouldReduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
          viewBox="0 0 600 600"
          className="absolute w-[660px] h-[660px] max-w-none text-lime-400/25 will-change-transform"
          fill="none"
        >
          <circle cx="300" cy="300" r="260" stroke="currentColor" strokeWidth="1" strokeDasharray="18 28" />
        </motion.svg>
      </div>

      {/* 6. Sweeping Light Ray + Shooting Eco-Streaks */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            animate={{ x: ['-40%', '140%'], opacity: [0, 0.22, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
            className="absolute -top-20 left-0 w-[280px] h-[140%] bg-gradient-to-r from-transparent via-emerald-400/15 to-transparent rotate-12 will-change-transform"
          />
          {METEOR_STREAKS.map((streak) => (
            <motion.div
              key={streak.id}
              style={{ top: streak.top }}
              initial={{ x: '-20vw', opacity: 0 }}
              animate={{ x: '120vw', opacity: [0, 0.85, 0] }}
              transition={{
                duration: streak.duration,
                delay: streak.delay,
                repeat: Infinity,
                repeatDelay: streak.repeatDelay,
                ease: 'easeInOut',
              }}
              className="absolute left-0 w-48 h-[2px] bg-gradient-to-r from-transparent via-emerald-300/80 to-lime-200/90 rounded-full -rotate-6 will-change-transform"
            />
          ))}
        </>
      )}

      {/* 7. Floating Animated E-Waste Icons (Livelier motion, GPU transform only) */}
      <div className="absolute inset-0">
        {EWASTE_ITEMS.map((item) => {
          const { Icon } = item;
          return (
            <motion.div
              key={item.id}
              style={{ left: item.left, top: item.top }}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, item.yDrift, 0],
                      x: [0, item.xDrift, 0],
                      rotate: item.rotateRange,
                      scale: [1, 1.12, 0.94, 1],
                      opacity: [0.5, 0.95, 0.5],
                    }
              }
              transition={{
                duration: item.duration,
                delay: item.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute p-3 rounded-2xl border will-change-transform ${item.colorClass}`}
            >
              <Icon className={item.sizeClass} />
            </motion.div>
          );
        })}
      </div>

      {/* 8. Floating Luminous Eco-Particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, p.yDrift, 0],
                  x: [0, p.xDrift, -p.xDrift * 0.5, 0],
                  opacity: [0.2, 0.85, 0.3, 0.2],
                  scale: [1, 1.45, 0.9, 1],
                }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute rounded-full will-change-transform ${p.colorClass}`}
        />
      ))}
    </div>
  );
};
