'use client';
import { Phone, MapPin } from 'lucide-react';
import { Reveal, TempleBell } from '@/components/ornaments';
import { wedding } from '@/lib/wedding-data';

export function Footer() {
  const { footer } = wedding
  return (
    <footer className="relative mx-auto max-w-3xl px-6 pb-16 pt-4 text-center">
      <div className="mb-6 flex justify-center gap-16">
        <TempleBell />
        <TempleBell delay={0.5} />
      </div>
      <Reveal>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
          <a
            href={`tel:${footer?.contactNumber?.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 font-serif text-foreground transition-colors hover:text-temple-red"
          >
            <Phone className="h-4 w-4 text-gold" />
            {footer?.contactNumber}
          </a>
          <a
            href={footer?.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-serif text-foreground transition-colors hover:text-temple-red"
          >
            <MapPin className="h-4 w-4 text-gold" />
            Google Maps
          </a>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-col items-center">
          <p className="font-telugu text-2xl text-gold-gradient">{footer?.thanks}</p>
          <p className="mt-1 font-telugu text-3xl text-temple-red">{footer?.auspicious}</p>
        </div>
      </Reveal>
    </footer>
  );
}
