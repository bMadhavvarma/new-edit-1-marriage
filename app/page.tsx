'use client';
import { useState, useRef } from 'react';
import { Navbar } from '@/components/navbar';
import { MusicPlayer } from '@/components/music-player';
import { FloatingPetals, GoldenSparkles } from '@/components/ambient-effects';
import { GoldDivider } from '@/components/ornaments';
import { Hero } from '@/components/sections/hero';
import { BlessingSection } from '@/components/sections/blessing';
import { CoupleSection } from '@/components/sections/couple';
import { MuhurthamSection } from '@/components/sections/muhurtham';
import { LagnaSection } from '@/components/sections/lagna';
import { VenueSection } from '@/components/sections/venue';
import { ProgrammeSection } from '@/components/sections/programme';
import { InvitationMessage } from '@/components/sections/invitation-message';
import { BlessingsSection } from '@/components/sections/blessings';
import { Footer } from '@/components/sections/footer';
import { FamilyDetailsSection } from '@/components/sections/family-details';
import { BlessingsTreeSection } from '@/components/sections/blessings-tree';

export default function Page() {
  const [opened, setOpened] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)

  const handleOpen = () => {
    setOpened(true)
    requestAnimationFrame(() => {
      contentRef?.current?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  return (
    <main className="paper-texture relative min-h-screen overflow-x-hidden">
      <FloatingPetals />
      <GoldenSparkles />
      <Navbar visible={opened} />
      <MusicPlayer active={opened} />

      <Hero onOpen={handleOpen} />

      <div ref={contentRef} className="relative z-20 pt-14">
        <BlessingSection />
        <GoldDivider label="✦" />
        <CoupleSection />
        <GoldDivider label="✦" />
        <MuhurthamSection />
        <GoldDivider label="✦" />
        <LagnaSection />
        <GoldDivider label="✦" />
        <VenueSection />
        <GoldDivider label="✦" />
        <ProgrammeSection />
        <GoldDivider label="✦" />
        <InvitationMessage />
        <GoldDivider label="✦" />
        <FamilyDetailsSection />
        <GoldDivider label="✦" />
        <BlessingsTreeSection />
        <GoldDivider label="✦" />
        <BlessingsSection />
        <GoldDivider label="✦" />
        <Footer />
      </div>
    </main>
  )
}
