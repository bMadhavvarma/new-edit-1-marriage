'use client';
import { Reveal } from '@/components/ornaments';
import { wedding } from '@/lib/wedding-data';

export function InvitationMessage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-4">
      <Reveal>
        <div className="relative rounded-3xl border border-gold/40 bg-cream/50 px-8 py-12 text-center backdrop-blur-sm">
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-gold/25" />
          <svg width="40" height="40" viewBox="0 0 24 24" className="mx-auto mb-5" fill="none" aria-hidden="true">
            <path d="M12 2c1.6 3 4 4.5 7 5-3 .5-5.4 2-7 5-1.6-3-4-4.5-7-5 3-.5 5.4-2 7-5z" fill="#C9A227" />
            <circle cx="12" cy="12" r="2" fill="#8E1B1B" />
          </svg>

          <h2 className="font-serif text-sm uppercase tracking-[0.35em] text-gold">Invitation</h2>
          <p className="mx-auto mt-5 max-w-xl font-telugu text-lg leading-relaxed text-foreground/85 text-pretty">
            {wedding?.invitationParagraph}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
