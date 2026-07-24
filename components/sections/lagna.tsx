'use client';
import Image from'next/image';
import { Reveal } from '@/components/ornaments';
import { wedding } from '@/lib/wedding-data';

const ROWS: { label: string; key: keyof typeof wedding.lagna }[] = [
  { label: 'లగ్నం', key: 'lagnam' },
  { label: 'నక్షత్రం', key: 'nakshatram' },
  { label: 'తిథి', key: 'tithi' },
  { label: 'సంవత్సరం', key: 'samvatsaram' },
]

export function LagnaSection() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-4">
      <Reveal className="mb-8 text-center">
        <p className="font-serif text-sm uppercase tracking-[0.35em] text-gold">Auspicious Details</p>
        <h2 className="mt-2 font-telugu text-3xl text-temple-red">లగ్న వివరాలు</h2>
      </Reveal>

      <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="relative mx-auto h-56 w-56">
            <div className="absolute inset-0 rounded-full bg-soft-orange/30 blur-2xl" />
            <Image src="/images/priest.png" alt="Illustration of a priest performing the ceremony" fill sizes="224px" className="relative object-contain" />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <ul className="divide-y divide-gold/25 rounded-2xl border border-gold/40 bg-cream/60 p-6 backdrop-blur-sm">
            {ROWS.map((r) => (
              <li key={r.key} className="flex items-center justify-between gap-4 py-3">
                <span className="font-telugu text-base text-gold">{r.label}</span>
                <span className="font-telugu text-right text-base text-foreground">
                  {wedding.lagna[r.key]?.trim() ? wedding.lagna[r.key] : '—'}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
