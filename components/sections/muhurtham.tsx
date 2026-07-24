'use client';
import Image from'next/image';
import { motion } from 'framer-motion';
import { Reveal } from '@/components/ornaments';
import { Countdown } from '@/components/countdown';
import { wedding } from '@/lib/wedding-data';

export function MuhurthamSection() {
  return (
    <section id="muhurtham" className="mx-auto max-w-2xl px-6 py-4">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-cream/70 p-10 text-center backdrop-blur-sm animate-glow">
          <div className="pointer-events-none absolute inset-2 rounded-2xl border border-gold/40" />

          <motion.div
            className="relative mx-auto mb-4 h-36 w-36"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="absolute inset-0 rounded-full bg-soft-orange/40 blur-2xl" />
            <Image src="/images/kalasham.png" alt="Illustration of a decorated Kalasham" fill sizes="144px" className="relative object-contain" />
          </motion.div>

          <h2 className="font-telugu text-4xl text-gold-gradient">{wedding.muhurtham.title}</h2>
          <span className="mx-auto my-5 block h-px w-20 bg-gold/60" />

          <p className="font-telugu text-xl text-temple-red">{wedding.dayTelugu}</p>
          <p className="mt-1 font-serif text-lg text-foreground">{wedding.dateEnglish}</p>

          <div className="mt-6 inline-flex flex-col items-center rounded-2xl border border-gold/40 bg-background/60 px-8 py-4">
            <span className="font-serif text-xs uppercase tracking-[0.3em] text-gold">Muhurtham Time</span>
            <span className="mt-1 font-serif text-2xl text-temple-red">{wedding.muhurtham.time}</span>
          </div>

          <Countdown />
        </div>
      </Reveal>
    </section>
  )
}
