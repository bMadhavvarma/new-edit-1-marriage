'use client';
import Image from'next/image';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { DriftingClouds } from '@/components/ambient-effects';
import { wedding } from '@/lib/wedding-data';

export function Hero({ onOpen }: { onOpen: () => void }) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 py-16 text-center"
    >
      {/* Temple background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/tirumala-hero.png"
          alt="Illustration of Tirumala temple at sunrise"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/45 to-background" />
      </div>

      <DriftingClouds />

      {/* Ornamental gold border frame */}
      <div className="pointer-events-none absolute inset-3 z-10 rounded-[2rem] border border-gold/50 sm:inset-6" />
      <div className="pointer-events-none absolute inset-5 z-10 rounded-[1.6rem] border border-gold/25 sm:inset-8" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="relative z-20 flex flex-col items-center"
      >
        {/* Deity */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.2 }}
          className="relative mb-4 h-40 w-40 sm:h-52 sm:w-52"
        >
          <div className="absolute inset-0 rounded-full bg-soft-orange/40 blur-2xl" />
          <Image
            src="/images/venkateswara.png"
            alt="Illustration of Lord Sri Venkateswara Swamy"
            fill
            priority
            sizes="208px"
            className="relative object-contain drop-shadow-[0_6px_18px_rgba(142,27,27,0.25)]"
          />
        </motion.div>

        <p className="font-telugu text-base text-temple-red sm:text-lg">{wedding.blessing}</p>

        <div className="mt-6 flex flex-col items-center gap-2">
          <h1 className="font-telugu text-4xl leading-tight text-gold-gradient sm:text-6xl">
            {wedding.bride.name}
          </h1>
          <span className="font-serif text-2xl text-temple-red sm:text-3xl">♡</span>
          <h1 className="font-telugu text-4xl leading-tight text-gold-gradient sm:text-6xl">
            {wedding.groom.name}
          </h1>
        </div>

        <p className="mt-6 font-serif text-sm uppercase tracking-[0.35em] text-foreground/70">
          Wedding Invitation
        </p>
        <p className="mt-2 font-serif text-xl text-foreground sm:text-2xl">{wedding.dateEnglish}</p>

        <motion.button
          type="button"
          onClick={onOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="mt-9 rounded-full bg-temple-red px-9 py-3.5 font-serif text-base tracking-wide text-primary-foreground shadow-[0_14px_30px_-12px_rgba(142,27,27,0.7)] transition-shadow animate-glow"
        >
          Open Invitation
        </motion.button>
      </motion.div>

      <motion.div
        className="absolute bottom-6 z-20 text-gold"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-hidden="true"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  )
}
