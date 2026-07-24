'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/*
 * Ambient "Nadaswaram + Veena" style drone synthesized with the Web Audio API.
 * A soft tanpura-like sustained chord (Sa–Pa–Sa) with gentle shimmer, so the
 * page plays real, calming instrumental sound without shipping an audio file.
 */
export function MusicPlayer({ active }: { active: boolean }) {
  const ctxRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const startedRef = useRef(false)
  const [playing, setPlaying] = useState(false)

  const buildGraph = useCallback(() => {
    if (startedRef.current) return
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new AudioCtx()
    ctxRef.current = ctx

    const master = ctx.createGain()
    master.gain.value = 0
    master.connect(ctx.destination)
    masterRef.current = master

    // gentle low-pass to keep it soft and warm
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 1400
    filter.connect(master)

    // Sa (C3), Pa (G3), Sa (C4) — tanpura-like drone
    const freqs = [130.81, 196.0, 261.63]
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator()
      osc.type = i === 2 ? 'sine' : 'triangle'
      osc.frequency.value = f

      const voiceGain = ctx.createGain()
      voiceGain.gain.value = i === 2 ? 0.05 : 0.08

      // slow amplitude shimmer for a plucked/sustained feel
      const lfo = ctx.createOscillator()
      lfo.frequency.value = 0.12 + i * 0.05
      const lfoGain = ctx.createGain()
      lfoGain.gain.value = 0.03
      lfo.connect(lfoGain)
      lfoGain.connect(voiceGain.gain)

      osc.connect(voiceGain)
      voiceGain.connect(filter)
      osc.start()
      lfo.start()
    })

    startedRef.current = true
  }, [])

  const fadeTo = useCallback((value: number, seconds = 1.5) => {
    const ctx = ctxRef.current
    const master = masterRef.current
    if (!ctx || !master) return
    master.gain.cancelScheduledValues(ctx.currentTime)
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime)
    master.gain.linearRampToValueAtTime(value, ctx.currentTime + seconds)
  }, [])

  const play = useCallback(async () => {
    buildGraph()
    await ctxRef.current?.resume()
    fadeTo(0.5, 2.2)
    setPlaying(true)
  }, [buildGraph, fadeTo])

  const stop = useCallback(() => {
    fadeTo(0, 1)
    setPlaying(false)
  }, [fadeTo])

  // Auto-start when the invitation is opened
  useEffect(() => {
    if (active && !startedRef.current) {
      void play()
    }
  }, [active, play])

  useEffect(() => {
    return () => {
      void ctxRef.current?.close()
    }
  }, [])

  const toggle = () => {
    if (playing) stop()
    else void play()
  }

  return (
    <AnimatePresence>
      {active && (
        <motion.button
          type="button"
          onClick={toggle}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          aria-label={playing ? 'Mute music' : 'Play music'}
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-background/90 text-temple-red shadow-lg backdrop-blur-sm animate-glow"
        >
          {playing ? (
            <Volume2 className="h-5 w-5" />
          ) : (
            <VolumeX className="h-5 w-5" />
          )}
          {playing && (
            <span className="absolute inset-0 rounded-full border border-gold/40 motion-safe:animate-ping" />
          )}
        </motion.button>
      )}
    </AnimatePresence>
  )
}
