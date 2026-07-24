'use client';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export function GoldDivider({ label }: { label?: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-md items-center gap-3 px-6 py-10" aria-hidden={!label}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" className="shrink-0">
        <path
          d="M12 2c1.6 3 4 4.5 7 5-3 .5-5.4 2-7 5-1.6-3-4-4.5-7-5 3-.5 5.4-2 7-5z"
          fill="#C9A227"
        />
        <circle cx="12" cy="12" r="2" fill="#8E1B1B" />
      </svg>
      {label ? <span className="font-telugu text-sm text-temple-red">{label}</span> : null}
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
    </div>
  )
}

/* Fade + rise on scroll into view */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function TempleBell({ delay = 0 }: { delay?: number }) {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <span className="h-6 w-px bg-gold/70" />
      <motion.svg
        width="40"
        height="52"
        viewBox="0 0 40 52"
        className="origin-top"
        animate={{ rotate: [-9, 9, -9] }}
        transition={{ duration: 3.4, delay, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M20 6c-6 0-9 4-9 12 0 7-2 10-5 14h28c-3-4-5-7-5-14 0-8-3-12-9-12z"
          fill="#C9A227"
          stroke="#a07c15"
          strokeWidth="1"
        />
        <circle cx="20" cy="5" r="3" fill="#8E1B1B" />
        <circle cx="20" cy="36" r="3" fill="#8E1B1B" />
      </motion.svg>
    </div>
  )
}

/* Small corner flourish for framed cards */
export function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg width="46" height="46" viewBox="0 0 46 46" className={className} fill="none" aria-hidden="true">
      <path d="M2 44V14C2 7 7 2 14 2h30" stroke="#C9A227" strokeWidth="1.5" fill="none" />
      <path d="M10 44V20c0-6 4-10 10-10h24" stroke="#C9A227" strokeWidth="1" opacity="0.6" fill="none" />
      <circle cx="14" cy="10" r="2.4" fill="#8E1B1B" />
    </svg>
  )
}
