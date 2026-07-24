'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { wedding } from '@/lib/wedding-data';

type TimeLeft = {
  days: number
  hours: number
  minutes: number
  seconds: number
}

const UNITS: { key: keyof TimeLeft; label: string }[] = [
  { key: 'days', label: 'రోజులు' },
  { key: 'hours', label: 'గంటలు' },
  { key: 'minutes', label: 'నిమిషాలు' },
  { key: 'seconds', label: 'క్షణాలు' },
]

function getTimeLeft(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now())
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function Countdown() {
  const target = new Date(wedding.countdownTarget).getTime()
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null)

  useEffect(() => {
    setTimeLeft(getTimeLeft(target))
    const id = setInterval(() => setTimeLeft(getTimeLeft(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const isOver =
    timeLeft &&
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0

  return (
    <div className="mt-8">
      <p className="font-telugu text-lg text-temple-red">{wedding.countdownTitle}</p>
      <span className="mx-auto my-4 block h-px w-16 bg-gold/50" />

      {isOver ? (
        <p className="font-telugu text-2xl text-gold-gradient">శుభ ముహూర్తం ఆసన్నమైంది</p>
      ) : (
        <div className="flex items-stretch justify-center gap-3 sm:gap-4">
          {UNITS.map((unit, i) => (
            <div key={unit.key} className="flex items-center gap-3 sm:gap-4">
              <div className="flex min-w-[64px] flex-col items-center rounded-2xl border border-gold/40 bg-background/70 px-3 py-3 sm:min-w-[76px] sm:px-4">
                <motion.span
                  key={timeLeft ? timeLeft[unit.key] : -1}
                  initial={{ y: -8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="font-serif text-3xl leading-none text-temple-red sm:text-4xl"
                >
                  {timeLeft ? String(timeLeft[unit.key]).padStart(2, '0') : '--'}
                </motion.span>
                <span className="mt-2 font-telugu text-xs text-gold sm:text-sm">{unit.label}</span>
              </div>
              {i < UNITS.length - 1 && (
                <span className="font-serif text-2xl text-gold/50 sm:text-3xl">:</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
