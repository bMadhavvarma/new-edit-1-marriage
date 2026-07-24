'use client';
import Image from'next/image';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Reveal } from '@/components/ornaments';
import { wedding } from '@/lib/wedding-data';

export function VenueSection() {
  const { venue } = wedding
  return (
    <section id="venue" className="mx-auto max-w-3xl px-6 py-4">
      <Reveal className="mb-8 text-center">
        <p className="font-serif text-sm uppercase tracking-[0.35em] text-gold">Wedding Venue</p>
        <h2 className="mt-2 font-telugu text-3xl text-temple-red">వివాహ వేదిక</h2>
      </Reveal>

      <Reveal>
        <div className="overflow-hidden rounded-3xl border border-gold/40 bg-cream/60 backdrop-blur-sm">
          <div className="relative h-56 w-full overflow-hidden sm:h-72">
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.12 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.4, ease: 'easeOut' }}
            >
              <Image src="/images/venue-temple.png" alt="Illustration of the wedding venue mandapam" fill sizes="768px" className="object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-cream/90 to-transparent" />
          </div>

          <div className="p-8 text-center">
            <h3 className="font-telugu text-2xl text-temple-red">{venue.name}</h3>
            <div className="mx-auto mt-4 max-w-sm space-y-1 font-telugu text-base text-foreground/85">
              <p>{venue.village}</p>
              <p>{venue.mandal}</p>
              <p>{venue.district}</p>
              <p>{venue.state}</p>
            </div>

            <motion.a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-dark-green px-7 py-3 font-serif text-sm text-primary-foreground shadow-md"
            >
              <MapPin className="h-4 w-4" />
              View on Google Maps
            </motion.a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
