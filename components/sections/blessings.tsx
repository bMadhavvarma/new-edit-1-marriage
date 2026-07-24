'use client';
import Image from'next/image';
import { Reveal } from '@/components/ornaments';
import { wedding } from '@/lib/wedding-data';

export function BlessingsSection() {
  const { bride, groom, blessingsClosing } = wedding
  return (
    <section id="blessings" className="mx-auto max-w-3xl px-6 py-4 text-center">
      <Reveal>
        <div className="relative mx-auto mb-6 h-32 w-32">
          <div className="absolute inset-0 rounded-full bg-soft-orange/40 blur-2xl" />
          <Image src="/images/lamp.png" alt="Illustration of a lit brass lamp" fill sizes="128px" className="relative object-contain" />
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="font-telugu text-2xl text-temple-red text-balance">{blessingsClosing.line1}</p>
        <p className="mx-auto mt-2 max-w-xl font-telugu text-lg text-foreground/80 text-pretty">
          {blessingsClosing.line2}
        </p>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="mx-auto mt-10 grid max-w-xl gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-gold/40 bg-cream/60 p-6">
            <p className="font-serif text-xs uppercase tracking-[0.3em] text-gold">Bride&apos;s Family</p>
            <p className="mt-2 font-telugu text-base text-foreground">{bride.father}</p>
            <p className="font-telugu text-base text-foreground">{bride.mother}</p>
          </div>
          <div className="rounded-2xl border border-gold/40 bg-cream/60 p-6">
            <p className="font-serif text-xs uppercase tracking-[0.3em] text-gold">Groom&apos;s Family</p>
            <p className="mt-2 font-telugu text-base text-foreground">{groom.father}</p>
            <p className="font-telugu text-base text-foreground">{groom.mother}</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
