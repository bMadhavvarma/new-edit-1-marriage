'use client';
import Image from'next/image';
import { motion } from 'framer-motion';
import { Reveal, CornerFlourish } from '@/components/ornaments';
import { wedding } from '@/lib/wedding-data';

function PersonCard({
  role,
  roleTelugu,
  name,
  relationLabel,
  father,
  mother,
  photo,
  delay,
}: {
  role: string
  roleTelugu: string
  name: string
  relationLabel: string
  father: string
  mother: string
  photo: string
  delay: number
}) {
  return (
    <Reveal delay={delay} className="w-full">
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        className="gold-frame relative flex flex-col items-center rounded-2xl bg-cream/70 p-8 backdrop-blur-sm"
      >
        <CornerFlourish className="absolute left-2 top-2" />
        <CornerFlourish className="absolute bottom-2 right-2 rotate-180" />

        <div className="relative mb-5 h-44 w-44 overflow-hidden rounded-full border-2 border-gold/60 shadow-md">
          <Image src={photo} alt={`Illustration of the ${role.toLowerCase()}`} fill sizes="176px" className="object-cover" />
        </div>

        <p className="font-serif text-xs uppercase tracking-[0.3em] text-gold">{role}</p>
        <h3 className="mt-1 font-telugu text-3xl text-temple-red">{name}</h3>

        <span className="my-4 h-px w-16 bg-gold/60" />

        <p className="font-telugu text-sm text-foreground/70">{relationLabel}</p>
        <p className="mt-1 font-telugu text-base text-foreground">{father}</p>
        <p className="font-telugu text-base text-foreground">{mother}</p>
      </motion.div>
    </Reveal>
  )
}

export function CoupleSection() {
  return (
    <section id="couple" className="mx-auto max-w-5xl px-6 py-4">
      <Reveal className="mb-10 text-center">
        <p className="font-serif text-sm uppercase tracking-[0.35em] text-gold">Bride &amp; Groom</p>
        <h2 className="mt-2 font-telugu text-3xl text-temple-red">వధూవరులు</h2>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2">
        <PersonCard
          role="Bride"
          roleTelugu="వధువు"
          name={wedding.bride.name}
          relationLabel="కుమార్తె — Daughter of"
          father={wedding.bride.father}
          mother={wedding.bride.mother}
          photo={wedding.bride.photo}
          delay={0}
        />
        <PersonCard
          role="Groom"
          roleTelugu="వరుడు"
          name={wedding.groom.name}
          relationLabel="కుమారుడు — Son of"
          father={wedding.groom.father}
          mother={wedding.groom.mother}
          photo={wedding.groom.photo}
          delay={0.15}
        />
      </div>
    </section>
  )
}
