'use client';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { Reveal } from '@/components/ornaments';
import { wedding } from '@/lib/wedding-data';

export function ProgrammeSection() {
  return (
    <section id="programme" className="mx-auto max-w-4xl px-6 py-4">
      <Reveal className="mb-10 text-center">
        <p className="font-serif text-sm uppercase tracking-[0.35em] text-gold">Programme</p>
        <h2 className="mt-2 font-telugu text-3xl text-temple-red">కార్యక్రమాలు</h2>
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2">
        {wedding?.programme?.map((event, i) => (
          <Reveal key={event?.title} delay={i * 0.12}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              className="gold-frame relative h-full rounded-2xl bg-cream/70 p-7 text-center backdrop-blur-sm"
            >
              <h3 className="font-telugu text-2xl text-temple-red">{event?.title}</h3>
              <p className="mt-1 font-telugu text-sm text-foreground/70">{event?.date}</p>
              <span className="mx-auto my-4 block h-px w-14 bg-gold/60" />

              <ul className="space-y-2">
                {event?.items?.map((item) => (
                  <li key={item?.label + item?.time} className="flex items-center justify-center gap-2 font-serif text-foreground">
                    <Clock className="h-4 w-4 text-gold" />
                    <span className="text-sm text-foreground/70">{item?.label}</span>
                    <span className="text-base text-temple-red">{item?.time}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
