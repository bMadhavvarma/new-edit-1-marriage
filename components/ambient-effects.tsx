'use client';
import { useMemo } from 'react';
import { motion } from 'framer-motion';

/* Deterministic pseudo-random so server & client match */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function Petal({ delay, x, duration, scale, hue }: { delay: number; x: number; duration: number; scale: number; hue: string }) {
  return (
    <motion.div
      aria-hidden="true"
      className="absolute top-[-6%]"
      style={{ left: `${x}%` }}
      initial={{ y: '-10vh', opacity: 0, rotate: 0 }}
      animate={{
        y: '110vh',
        opacity: [0, 0.9, 0.9, 0],
        rotate: [0, 90, 220, 360],
        x: [0, 24, -18, 12],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg width={16 * scale} height={16 * scale} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2c3.5 3 6 6.5 6 10.5S15.5 20 12 22c-3.5-2-6-5-6-9S8.5 5 12 2z"
          fill={hue}
          opacity="0.85"
        />
      </svg>
    </motion.div>
  )
}

export function FloatingPetals() {
  const petals = useMemo(() => {
    const rand = seeded(7)
    const hues = ['#F7D8A5', '#E6CF85', '#C9A227', '#f0b8a0', '#f6dca0']
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: rand() * 100,
      delay: rand() * 12,
      duration: 11 + rand() * 12,
      scale: 0.7 + rand() * 1.3,
      hue: hues[Math.floor(rand() * hues.length)],
    }))
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <Petal key={p.id} {...p} />
      ))}
    </div>
  )
}

export function DriftingClouds() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-full overflow-hidden" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/60 blur-2xl"
          style={{
            width: 220 + i * 90,
            height: 90 + i * 24,
            top: `${8 + i * 14}%`,
            left: `${i * 30}%`,
          }}
          animate={{ x: ['-6%', '10%', '-6%'] }}
          transition={{ duration: 26 + i * 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

export function GoldenSparkles() {
  const sparks = useMemo(() => {
    const rand = seeded(21)
    return Array.from({ length: 22 }, (_, i) => ({
      id: i,
      x: rand() * 100,
      y: rand() * 100,
      delay: rand() * 6,
      duration: 3 + rand() * 4,
      size: 2 + rand() * 4,
    }))
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {sparks.map((s) => (
        <motion.span
          key={s.id}
          className="absolute rounded-full bg-gold"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
          animate={{ opacity: [0, 0.9, 0], scale: [0.5, 1.4, 0.5] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
