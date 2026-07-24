'use client';
import Image from'next/image';
import { Reveal } from '@/components/ornaments';
import { TempleBell } from '@/components/ornaments';
import { wedding } from '@/lib/wedding-data';

export function BlessingSection() {
  return (
    <section className="relative mx-auto max-w-3xl px-6 py-4 text-center">
      <div className="mb-6 flex justify-center gap-14">
        <TempleBell />
        <TempleBell delay={0.6} />
      </div>

      <Reveal>
        <div className="relative mx-auto mb-6 h-48 w-48 sm:h-60 sm:w-60">
          <div className="absolute inset-0 rounded-full bg-soft-orange/40 blur-2xl" />
          <Image
            src="/images/venkateswara.png"
            alt="Illustration of Lord Sri Venkateswara Swamy"
            fill
            sizes="240px"
            className="relative object-contain"
          />
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <h2 className="font-telugu text-2xl text-temple-red sm:text-3xl text-balance">
          {wedding.blessing}
        </h2>
      </Reveal>

      <Reveal delay={0.2}>
        <p className="mx-auto mt-6 max-w-2xl font-telugu text-lg leading-relaxed text-foreground/85 text-pretty">
          {wedding.invitationParagraph}
        </p>
      </Reveal>
    </section>
  )
}
